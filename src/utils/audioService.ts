import { RouteResultData } from '../types';
import { getStationName, getLineName } from './stationTranslations';

class AudioService {
  private synth: SpeechSynthesis | null = typeof window !== 'undefined' ? window.speechSynthesis : null;
  private isSpeakingState = false;

  public isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public isVoiceSearchSupported(): boolean {
    if (typeof window === 'undefined') return false;
    return 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
  }

  public stop(): void {
    if (this.synth) {
      this.synth.cancel();
      this.isSpeakingState = false;
    }
  }

  public isSpeaking(): boolean {
    return this.synth ? this.synth.speaking || this.isSpeakingState : false;
  }

  public speak(text: string, lang: string = 'hi-IN'): void {
    if (!this.synth) return;

    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.92; // Slightly slower for crisp metro announcement
    utterance.pitch = 1.0;

    // Pick a natural voice if available
    const voices = this.synth.getVoices();
    const preferredVoice = voices.find(
      (v) => v.lang.startsWith(lang.substring(0, 2)) || v.lang.includes('IN')
    );
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => {
      this.isSpeakingState = true;
    };

    utterance.onend = () => {
      this.isSpeakingState = false;
    };

    utterance.onerror = () => {
      this.isSpeakingState = false;
    };

    this.synth.speak(utterance);
  }

  // Announces complete route summary in Metro Voice style
  public announceRoute(routeData: RouteResultData, language: string = 'Hindi'): void {
    const isHindi = language === 'Hindi';
    const fromName = getStationName(routeData.fromStation, language);
    const toName = getStationName(routeData.toStation, language);

    let script = '';

    if (isHindi) {
      script = `नमस्कार! आपकी मेट्रो यात्रा ${fromName} से ${toName} के लिए तैयार है। `;
      script += `कुल यात्रा समय ${routeData.totalTimeMins} मिनट है और किराया ₹${routeData.totalFare} है। `;

      // Steps
      const interchanges = routeData.steps.filter((s) => s.isInterchange);
      if (interchanges.length === 0) {
        script += `यह एक सीधी यात्रा है। किसी लाइन को बदलने की आवश्यकता नहीं है। `;
      } else {
        script += `इस यात्रा में ${interchanges.length} इंटरचेंज हैं। `;
        interchanges.forEach((ic) => {
          const stName = getStationName(ic.stationName, language);
          const lineName = getLineName(ic.line, language);
          script += `${stName} पर ${lineName} ट्रेन में बदलें। `;
        });
      }

      script += `आपकी यात्रा शुभ हो!`;
    } else {
      script = `Welcome! Your metro journey from ${fromName} to ${toName} is set. `;
      script += `Total travel time is ${routeData.totalTimeMins} minutes and fare is ${routeData.totalFare} rupees. `;

      const interchanges = routeData.steps.filter((s) => s.isInterchange);
      if (interchanges.length === 0) {
        script += `This is a direct route with no line changes. `;
      } else {
        script += `This route includes ${interchanges.length} line transfer. `;
        interchanges.forEach((ic) => {
          const stName = getStationName(ic.stationName, language);
          script += `Change train at ${stName}. `;
        });
      }

      script += `Have a safe journey!`;
    }

    this.speak(script, isHindi ? 'hi-IN' : 'en-IN');
  }

  // Official DMRC Announcement Builder
  public getOfficialDMRCAnnouncement(
    stationName: string,
    options: {
      isTerminal?: boolean;
      isInterchange?: boolean;
      interchangeLine?: string;
      language?: string;
      includeSafetyReminder?: boolean;
    } = {}
  ): { hindi: string; english: string; combinedScript: string } {
    const { isTerminal = false, isInterchange = false, interchangeLine = '', language = 'Hindi', includeSafetyReminder = false } = options;

    const hiStation = getStationName(stationName, 'Hindi');
    const enStation = getStationName(stationName, 'English');

    const hiLine = interchangeLine ? getLineName(interchangeLine, 'Hindi') : '';
    const enLine = interchangeLine ? `${getLineName(interchangeLine, 'English')} Line` : '';

    let hindi = '';
    let english = '';

    const gapHi = "कृपया ध्यान दें, ट्रेन और प्लेटफॉर्म के बीच की दूरी का ध्यान रखें।";
    const gapEn = "Please watch the gap between the train and the platform.";

    if (isTerminal) {
      const hiTransfer = isInterchange && hiLine ? `${hiLine} के लिए यहाँ बदलें। ` : '';
      const enTransfer = isInterchange && enLine ? `Interchange here for the ${enLine}. ` : '';

      hindi = `${hiStation} में आपका स्वागत है। यह इस ट्रेन का अंतिम स्टेशन है। ${hiTransfer}यात्री कृपया ध्यान दें, सभी यात्री ट्रेन से उतर जाएं। ${gapHi}`;
      english = `Welcome to ${enStation}. This is the terminal station for this train. ${enTransfer}Passengers are requested to please alight from the train. ${gapEn}`;
    } else if (isInterchange && (hiLine || enLine)) {
      hindi = `अगला स्टेशन ${hiStation} है। ${hiLine} के लिए यहाँ बदलें। ${gapHi}`;
      english = `The next station is ${enStation}. Interchange here for the ${enLine}. ${gapEn}`;
    } else {
      hindi = `अगला स्टेशन ${hiStation} है। ${gapHi}`;
      english = `The next station is ${enStation}. ${gapEn}`;
    }

    if (includeSafetyReminder) {
      hindi += ` मेट्रो के अंदर भीख मांगना और गाना गाना वर्जित है।`;
      english += ` Begging and singing inside the metro are strictly prohibited.`;
    }

    const isHindi = language === 'Hindi';
    const combinedScript = isHindi ? `${hindi} ${english}` : `${english} ${hindi}`;

    return { hindi, english, combinedScript };
  }

  // Live Station Announcement chime using official DMRC format
  public announceStation(
    currentStation: string,
    nextStation?: string,
    isInterchange?: boolean,
    interchangeLine?: string,
    language: string = 'Hindi'
  ): void {
    const targetStation = nextStation || currentStation;
    const isTerminal = !nextStation;

    const ann = this.getOfficialDMRCAnnouncement(targetStation, {
      isTerminal,
      isInterchange,
      interchangeLine,
      language,
      includeSafetyReminder: Math.random() > 0.7, // Random compliance safety reminder
    });

    const isHindi = language === 'Hindi';
    this.speak(ann.combinedScript, isHindi ? 'hi-IN' : 'en-IN');
  }

  // Mid-journey DMRC safety and gap reminder
  public announceMidJourneySafety(language: string = 'Hindi'): void {
    const hindi = `यात्री कृपया ध्यान दें, ट्रेन और प्लेटफॉर्म के बीच की दूरी का ध्यान रखें। मेट्रो के अंदर भीख मांगना और गाना गाना वर्जित है।`;
    const english = `Passengers are requested to please watch the gap between the train and the platform. Begging and singing inside the metro are strictly prohibited.`;
    const script = language === 'Hindi' ? `${hindi} ${english}` : `${english} ${hindi}`;
    this.speak(script, language === 'Hindi' ? 'hi-IN' : 'en-IN');
  }

  // Voice Recognition for speech-to-text station search
  public listenForVoiceInput(
    onResult: (text: string) => void,
    onError?: (err: string) => void,
    onEnd?: () => void
  ): any {
    if (!this.isVoiceSearchSupported()) {
      if (onError) onError('Voice search is not supported in this browser.');
      return null;
    }

    try {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();

      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'hi-IN'; // Default to Hindi/Indian accent English

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          onResult(transcript);
        }
      };

      recognition.onerror = (event: any) => {
        if (onError) onError(event.error || 'Voice input error');
      };

      recognition.onend = () => {
        if (onEnd) onEnd();
      };

      recognition.start();
      return recognition;
    } catch (e) {
      if (onError) onError('Could not start voice recognition');
      return null;
    }
  }

  /**
   * Plays official Apple iOS Notification Sound
   * - enabled = true: Apple iOS Tri-Tone / Note Glass Chime
   * - enabled = false: Apple iOS Toggle OFF / Lock Tap sound
   */
  public playAppleNotificationSound(enabled: boolean): void {
    if (typeof window === 'undefined') return;
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) return;
      const ctx = new AudioCtxClass();

      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const now = ctx.currentTime;

      if (enabled) {
        // Apple iOS Official Notification Tri-Tone / Glass Chime
        // Tone 1: C6 (1046.50 Hz)
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(1046.50, now);
        gain1.gain.setValueAtTime(0.25, now);
        gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc1.start(now);
        osc1.stop(now + 0.22);

        // Tone 2: E6 (1318.51 Hz) - 80ms delay
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(1318.51, now + 0.08);
        gain2.gain.setValueAtTime(0.30, now + 0.08);
        gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(now + 0.08);
        osc2.stop(now + 0.32);

        // Tone 3: G6 (1567.98 Hz) & C7 (2093.00 Hz) - 160ms delay
        const osc3 = ctx.createOscillator();
        const gain3 = ctx.createGain();
        osc3.type = 'sine';
        osc3.frequency.setValueAtTime(1567.98, now + 0.16);
        gain3.gain.setValueAtTime(0.35, now + 0.16);
        gain3.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
        osc3.connect(gain3);
        gain3.connect(ctx.destination);
        osc3.start(now + 0.16);
        osc3.stop(now + 0.45);

        const osc4 = ctx.createOscillator();
        const gain4 = ctx.createGain();
        osc4.type = 'sine';
        osc4.frequency.setValueAtTime(2093.00, now + 0.16);
        gain4.gain.setValueAtTime(0.22, now + 0.16);
        gain4.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
        osc4.connect(gain4);
        gain4.connect(ctx.destination);
        osc4.start(now + 0.16);
        osc4.stop(now + 0.45);
      } else {
        // Apple iOS Official Toggle OFF (Soft Mechanical Tap/Click)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(750, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.07);
        gain.gain.setValueAtTime(0.28, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.07);
      }
    } catch (e) {
      console.warn('Apple sound synthesis failed:', e);
    }
  }
}

export const audioService = new AudioService();
