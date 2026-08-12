import { MetroLineInfo, Station, RecentRoute, FavoriteStation, RouteResultData, JourneyStep, MetroLineId, StationDetail, Landmark, StationFacility } from '../types';

export const METRO_LINES: Record<MetroLineId, MetroLineInfo> = {
  Yellow: { id: 'Yellow', name: 'Yellow Line', color: '#FFD700', bgClass: 'bg-[#FFD700]', textClass: 'text-black' },
  Blue: { id: 'Blue', name: 'Blue Line', color: '#0058BC', bgClass: 'bg-[#0058BC]', textClass: 'text-white' },
  Violet: { id: 'Violet', name: 'Violet Line', color: '#8A2BE2', bgClass: 'bg-[#8A2BE2]', textClass: 'text-white' },
  Red: { id: 'Red', name: 'Red Line', color: '#E50914', bgClass: 'bg-[#E50914]', textClass: 'text-white' },
  Magenta: { id: 'Magenta', name: 'Magenta Line', color: '#D10074', bgClass: 'bg-[#D10074]', textClass: 'text-white' },
  Pink: { id: 'Pink', name: 'Pink Line', color: '#FF69B4', bgClass: 'bg-[#FF69B4]', textClass: 'text-white' },
  Green: { id: 'Green', name: 'Green Line', color: '#008000', bgClass: 'bg-[#008000]', textClass: 'text-white' },
  Orange: { id: 'Orange', name: 'Airport Express', color: '#FF8C00', bgClass: 'bg-[#FF8C00]', textClass: 'text-white' },
  Grey: { id: 'Grey', name: 'Grey Line', color: '#808080', bgClass: 'bg-[#808080]', textClass: 'text-white' },
  Aqua: { id: 'Aqua', name: 'Aqua Line (Noida)', color: '#00C8C8', bgClass: 'bg-[#00C8C8]', textClass: 'text-white' },
  Rapid: { id: 'Rapid', name: 'Rapid Metro Gurugram', color: '#9333EA', bgClass: 'bg-[#9333EA]', textClass: 'text-white' },
};

export const RAW_DELHI_STATIONS: Station[] = [
  // Yellow Line
  { id: 'samaypur_badli', name: 'Samaypur Badli', lines: ['Yellow'] },
  { id: 'rohinisector1819', name: 'Rohini Sector 18, 19', lines: ['Yellow'] },
  { id: 'haiderpur_badli_mor', name: 'Haiderpur Badli Mor', lines: ['Yellow'] },
  { id: 'jahangirpuri', name: 'Jahangirpuri', lines: ['Yellow'] },
  { id: 'adarsh_nagar', name: 'Adarsh Nagar', lines: ['Yellow'] },
  { id: 'azadpur', name: 'Azadpur', lines: ['Yellow', 'Pink'], isInterchange: true },
  { id: 'model_town', name: 'Model Town', lines: ['Yellow'] },
  { id: 'gtb_nagar', name: 'Guru Tegh Bahadur Nagar', lines: ['Yellow'] },
  { id: 'vishwa_vidyalaya', name: 'Vishwavidyalaya', lines: ['Yellow'] },
  { id: 'vidhan_sabha', name: 'Vidhan Sabha', lines: ['Yellow'] },
  { id: 'civil_lines', name: 'Civil Lines', lines: ['Yellow'] },
  { id: 'kashmere_gate', name: 'Kashmere Gate', lines: ['Red', 'Yellow', 'Violet'], isInterchange: true },
  { id: 'chandni_chowk', name: 'Chandni Chowk', lines: ['Yellow'] },
  { id: 'chawri_bazar', name: 'Chawri Bazar', lines: ['Yellow'] },
  { id: 'new_delhi', name: 'New Delhi', lines: ['Yellow', 'Orange'], isInterchange: true },
  { id: 'rajiv_chowk', name: 'Rajiv Chowk', lines: ['Yellow', 'Blue'], isInterchange: true },
  { id: 'patel_chowk', name: 'Patel Chowk', lines: ['Yellow'] },
  { id: 'central_secretariat', name: 'Central Secretariat', lines: ['Yellow', 'Violet'], isInterchange: true },
  { id: 'udyog_bhawan', name: 'Udyog Bhawan', lines: ['Yellow'] },
  { id: 'lok_kalyan_marg', name: 'Lok Kalyan Marg', lines: ['Yellow'] },
  { id: 'jor_bagh', name: 'Jor Bagh', lines: ['Yellow'] },
  { id: 'dilli_haat_ina', name: 'Dilli Haat - INA', lines: ['Yellow', 'Pink'], isInterchange: true },
  { id: 'aiims', name: 'AIIMS', lines: ['Yellow'] },
  { id: 'green_park', name: 'Green Park', lines: ['Yellow'] },
  { id: 'hauz_khas', name: 'Hauz Khas', lines: ['Yellow', 'Magenta'], isInterchange: true },
  { id: 'malviya_nagar', name: 'Malviya Nagar', lines: ['Yellow'] },
  { id: 'saket', name: 'Saket', lines: ['Yellow'] },
  { id: 'qutab_minar', name: 'Qutub Minar', lines: ['Yellow'] },
  { id: 'chhatarpur', name: 'Chhatarpur', lines: ['Yellow'] },
  { id: 'sultanpur', name: 'Sultanpur', lines: ['Yellow'] },
  { id: 'ghitorni', name: 'Ghitorni', lines: ['Yellow'] },
  { id: 'arjan_garh', name: 'Arjan Garh', lines: ['Yellow'] },
  { id: 'guru_dronacharya', name: 'Guru Dronacharya', lines: ['Yellow'] },
  { id: 'sikanderpur', name: 'Sikanderpur', lines: ['Yellow', 'Rapid'], isInterchange: true },
  { id: 'mg_road', name: 'MG Road', lines: ['Yellow'] },
  { id: 'iffco_chowk', name: 'IFFCO Chowk', lines: ['Yellow'] },
  { id: 'millennium_city_centre', name: 'Millennium City Centre Gurugram', lines: ['Yellow'] },

  // Blue Line
  { id: 'dwarka_sector_21', name: 'Dwarka Sector 21', lines: ['Blue', 'Orange'], isInterchange: true },
  { id: 'dwarka_sector_8', name: 'Dwarka Sector 8', lines: ['Blue'] },
  { id: 'dwarka_sector_9', name: 'Dwarka Sector 9', lines: ['Blue'] },
  { id: 'dwarka_sector_10', name: 'Dwarka Sector 10', lines: ['Blue'] },
  { id: 'dwarka_sector_11', name: 'Dwarka Sector 11', lines: ['Blue'] },
  { id: 'dwarka_sector_12', name: 'Dwarka Sector 12', lines: ['Blue'] },
  { id: 'dwarka_sector_13', name: 'Dwarka Sector 13', lines: ['Blue'] },
  { id: 'dwarka_sector_14', name: 'Dwarka Sector 14', lines: ['Blue'] },
  { id: 'dwarka', name: 'Dwarka', lines: ['Blue', 'Grey'], isInterchange: true },
  { id: 'dwarka_mor', name: 'Dwarka Mor', lines: ['Blue'] },
  { id: 'nawada', name: 'Nawada', lines: ['Blue'] },
  { id: 'uttam_nagar_west', name: 'Uttam Nagar West', lines: ['Blue'] },
  { id: 'uttam_nagar_east', name: 'Uttam Nagar East', lines: ['Blue'] },
  { id: 'janakpuri_west', name: 'Janakpuri West', lines: ['Blue', 'Magenta'], isInterchange: true },
  { id: 'janakpuri_east', name: 'Janakpuri East', lines: ['Blue'] },
  { id: 'tilak_nagar', name: 'Tilak Nagar', lines: ['Blue'] },
  { id: 'subhash_nagar', name: 'Subhash Nagar', lines: ['Blue'] },
  { id: 'tagore_garden', name: 'Tagore Garden', lines: ['Blue'] },
  { id: 'rajouri_garden', name: 'Rajouri Garden', lines: ['Blue', 'Pink'], isInterchange: true },
  { id: 'ramesh_nagar', name: 'Ramesh Nagar', lines: ['Blue'] },
  { id: 'moti_nagar', name: 'Moti Nagar', lines: ['Blue'] },
  { id: 'kirti_nagar', name: 'Kirti Nagar', lines: ['Blue', 'Green'], isInterchange: true },
  { id: 'shadipur', name: 'Shadipur', lines: ['Blue'] },
  { id: 'patel_nagar', name: 'Patel Nagar', lines: ['Blue'] },
  { id: 'rajendra_place', name: 'Rajendra Place', lines: ['Blue'] },
  { id: 'karol_bagh', name: 'Karol Bagh', lines: ['Blue'] },
  { id: 'jhandewalan', name: 'Jhandewalan', lines: ['Blue'] },
  { id: 'rk_ashram_marg', name: 'R K Ashram Marg', lines: ['Blue'] },
  { id: 'barakhamba_road', name: 'Barakhamba Road', lines: ['Blue'] },
  { id: 'mandi_house', name: 'Mandi House', lines: ['Blue', 'Violet'], isInterchange: true },
  { id: 'supreme_court', name: 'Supreme Court (Pragati Maidan)', lines: ['Blue'] },
  { id: 'indraprastha', name: 'Indraprastha', lines: ['Blue'] },
  { id: 'yamuna_bank', name: 'Yamuna Bank', lines: ['Blue'] },
  { id: 'akshardham', name: 'Akshardham', lines: ['Blue'] },
  { id: 'mayur_vihar_1', name: 'Mayur Vihar Phase-1', lines: ['Blue', 'Pink'], isInterchange: true },
  { id: 'mayur_vihar_ext', name: 'Mayur Vihar Extension', lines: ['Blue'] },
  { id: 'new_ashok_nagar', name: 'New Ashok Nagar', lines: ['Blue'] },
  { id: 'noida_sector_15', name: 'Noida Sector 15', lines: ['Blue'] },
  { id: 'noida_sector_16', name: 'Noida Sector 16', lines: ['Blue'] },
  { id: 'noida_sector_18', name: 'Noida Sector 18', lines: ['Blue'] },
  { id: 'botanical_garden', name: 'Botanical Garden', lines: ['Blue', 'Magenta'], isInterchange: true },
  { id: 'golf_course', name: 'Golf Course', lines: ['Blue'] },
  { id: 'noida_city_ctr', name: 'Noida City Centre', lines: ['Blue'] },
  { id: 'noida_sector_34', name: 'Noida Sector 34', lines: ['Blue'] },
  { id: 'noida_sector_52', name: 'Noida Sector 52', lines: ['Blue'] },
  { id: 'noida_sector_61', name: 'Noida Sector 61', lines: ['Blue'] },
  { id: 'noida_sector_59', name: 'Noida Sector 59', lines: ['Blue'] },
  { id: 'noida_sector_62', name: 'Noida Sector 62', lines: ['Blue'] },
  { id: 'noida_electronic_city', name: 'Noida Electronic City', lines: ['Blue'] },
  { id: 'laxmi_nagar', name: 'Laxmi Nagar', lines: ['Blue'] },
  { id: 'nirman_vihar', name: 'Nirman Vihar', lines: ['Blue'] },
  { id: 'preet_vihar', name: 'Preet Vihar', lines: ['Blue'] },
  { id: 'karkarduma', name: 'Karkarduma', lines: ['Blue', 'Pink'], isInterchange: true },
  { id: 'anand_vihar', name: 'Anand Vihar ISBT', lines: ['Blue', 'Pink'], isInterchange: true },
  { id: 'kaushambi', name: 'Kaushambi', lines: ['Blue'] },
  { id: 'vaishali', name: 'Vaishali', lines: ['Blue'] },

  // Red Line
  { id: 'shaheed_sthal', name: 'Shaheed Sthal (New Bus Adda)', lines: ['Red'] },
  { id: 'hindon_river', name: 'Hindon River', lines: ['Red'] },
  { id: 'mahanagar', name: 'Mahanagar', lines: ['Red'] },
  { id: 'shyam_park', name: 'Shyam Park', lines: ['Red'] },
  { id: 'rajendra_nagar', name: 'Major Mohit Sharma Rajendra Nagar', lines: ['Red'] },
  { id: 'raj_bagh', name: 'Raj Bagh', lines: ['Red'] },
  { id: 'shaheed_nagar', name: 'Shaheed Nagar', lines: ['Red'] },
  { id: 'dilshad_garden', name: 'Dilshad Garden', lines: ['Red'] },
  { id: 'jhilmil', name: 'Jhilmil', lines: ['Red'] },
  { id: 'mansarovar_park', name: 'Mansarovar Park', lines: ['Red'] },
  { id: 'shahdara', name: 'Shahdara', lines: ['Red'] },
  { id: 'welcome', name: 'Welcome', lines: ['Red', 'Pink'], isInterchange: true },
  { id: 'seelampur', name: 'Seelampur', lines: ['Red'] },
  { id: 'shastri_park', name: 'Shastri Park', lines: ['Red'] },
  { id: 'kashmere_gate', name: 'Kashmere Gate', lines: ['Red', 'Yellow', 'Violet'], isInterchange: true },
  { id: 'tis_hazari', name: 'Tis Hazari', lines: ['Red'] },
  { id: 'pul_bangash', name: 'Pul Bangash', lines: ['Red'] },
  { id: 'pratap_nagar', name: 'Pratap Nagar', lines: ['Red'] },
  { id: 'shastri_nagar', name: 'Shastri Nagar', lines: ['Red'] },
  { id: 'inderlok', name: 'Inderlok', lines: ['Red', 'Green'], isInterchange: true },
  { id: 'kanhaiya_nagar', name: 'Kanhaiya Nagar', lines: ['Red'] },
  { id: 'keshav_puram', name: 'Keshav Puram', lines: ['Red'] },
  { id: 'netaji_subhash_place', name: 'Netaji Subhash Place', lines: ['Red', 'Pink'], isInterchange: true },
  { id: 'shakurpur', name: 'Shakurpur', lines: ['Red', 'Pink'], isInterchange: true },
  { id: 'kohat_enclave', name: 'Kohat Enclave', lines: ['Red'] },
  { id: 'pitampura', name: 'Pitam Pura', lines: ['Red'] },
  { id: 'rohini_east', name: 'Rohini East', lines: ['Red'] },
  { id: 'rohini_west', name: 'Rohini West', lines: ['Red'] },
  { id: 'rithala', name: 'Rithala', lines: ['Red'] },

  // Violet Line
  { id: 'lal_quila', name: 'Lal Quila', lines: ['Violet'] },
  { id: 'jama_masjid', name: 'Jama Masjid', lines: ['Violet'] },
  { id: 'delhi_gate', name: 'Delhi Gate', lines: ['Violet'] },
  { id: 'ito', name: 'ITO', lines: ['Violet'] },
  { id: 'janpath', name: 'Janpath', lines: ['Violet'] },
  { id: 'khan_market', name: 'Khan Market', lines: ['Violet'] },
  { id: 'jln_stadium', name: 'Jawaharlal Nehru Stadium', lines: ['Violet'] },
  { id: 'jangpura', name: 'Jangpura', lines: ['Violet'] },
  { id: 'lajpat_nagar', name: 'Lajpat Nagar', lines: ['Violet', 'Pink'], isInterchange: true },
  { id: 'moolchand', name: 'Moolchand', lines: ['Violet'] },
  { id: 'kailash_colony', name: 'Kailash Colony', lines: ['Violet'] },
  { id: 'nehru_place', name: 'Nehru Place', lines: ['Violet'] },
  { id: 'kalkaji_mandir', name: 'Kalkaji Mandir', lines: ['Violet', 'Magenta'], isInterchange: true },
  { id: 'govind_puri', name: 'Govind Puri', lines: ['Violet'] },
  { id: 'harkesh_nagar', name: 'Harkesh Nagar Okhla', lines: ['Violet'] },
  { id: 'jasola_apollo', name: 'Jasola Apollo', lines: ['Violet'] },
  { id: 'sarita_vihar', name: 'Sarita Vihar', lines: ['Violet'] },
  { id: 'mohan_estate', name: 'Mohan Estate', lines: ['Violet'] },
  { id: 'tughlakabad_station', name: 'Tughlakabad Station', lines: ['Violet'] },
  { id: 'badarpur_border', name: 'Badarpur Border', lines: ['Violet'] },
  { id: 'sarai', name: 'Sarai', lines: ['Violet'] },
  { id: 'nhpc_chowk', name: 'NHPC Chowk', lines: ['Violet'] },
  { id: 'mewala_maharajpur', name: 'Mewala Maharajpur', lines: ['Violet'] },
  { id: 'sector_28_faridabad', name: 'Sector 28 (Faridabad)', lines: ['Violet'] },
  { id: 'badkal_mor', name: 'Badkal Mor', lines: ['Violet'] },
  { id: 'old_faridabad', name: 'Old Faridabad', lines: ['Violet'] },
  { id: 'neelam_chowk', name: 'Neelam Chowk Ajronda', lines: ['Violet'] },
  { id: 'bata_chowk', name: 'Bata Chowk', lines: ['Violet'] },
  { id: 'escorts_mujesar', name: 'Escorts Mujesar', lines: ['Violet'] },
  { id: 'raja_nahar_singh', name: 'Raja Nahar Singh (Ballabhgarh)', lines: ['Violet'] },

  // Magenta Line
  { id: 'palam', name: 'Palam', lines: ['Magenta'] },
  { id: 'terminal_1_igi_airport', name: 'Terminal 1-IGI Airport', lines: ['Magenta'] },
  { id: 'vasant_vihar', name: 'Vasant Vihar', lines: ['Magenta'] },
  { id: 'munirka', name: 'Munirka', lines: ['Magenta'] },
  { id: 'rk_puram', name: 'R.K. Puram', lines: ['Magenta'] },
  { id: 'iit_delhi', name: 'IIT Delhi', lines: ['Magenta'] },
  { id: 'chirag_delhi', name: 'Chirag Delhi', lines: ['Magenta'] },
  { id: 'greater_kailash', name: 'Greater Kailash', lines: ['Magenta'] },
  { id: 'jamia_millia_islamia', name: 'Jamia Millia Islamia', lines: ['Magenta'] },

  // Pink Line
  { id: 'majlis_park', name: 'Majlis Park', lines: ['Pink'] },
  { id: 'shalimar_bagh', name: 'Shalimar Bagh', lines: ['Pink'] },
  { id: 'shakurpur', name: 'Shakurpur', lines: ['Pink'] },
  { id: 'punjabi_bagh_west', name: 'Punjabi Bagh West', lines: ['Pink', 'Green'], isInterchange: true },
  { id: 'esi_basaidarapur', name: 'ESI - Basaidarapur', lines: ['Pink'] },
  { id: 'mayapuri', name: 'Mayapuri', lines: ['Pink'] },
  { id: 'naraina_vihar', name: 'Naraina Vihar', lines: ['Pink'] },
  { id: 'delhi_cantt', name: 'Delhi Cantt.', lines: ['Pink'] },
  { id: 'south_campus', name: 'Durgabai Deshmukh South Campus', lines: ['Pink', 'Orange'], isInterchange: true },
  { id: 'moti_bagh', name: 'Sir M. Vishweshwariah Moti Bagh', lines: ['Pink'] },
  { id: 'bhikaji_cama_place', name: 'Bhikaji Cama Place', lines: ['Pink'] },
  { id: 'sarojini_nagar', name: 'Sarojini Nagar', lines: ['Pink'] },
  { id: 'south_extension', name: 'South Extension', lines: ['Pink'] },
  { id: 'vinobapuri', name: 'Vinobapuri', lines: ['Pink'] },
  { id: 'ashram', name: 'Ashram', lines: ['Pink'] },
  { id: 'sarai_kale_khan_nizamuddin', name: 'Sarai Kale Khan - Nizamuddin', lines: ['Pink'] },
  { id: 'hazrat_nizamuddin', name: 'Hazrat Nizamuddin', lines: ['Pink'] },
  { id: 'mayur_vihar_pocket_1', name: 'Mayur Vihar Pocket-1', lines: ['Pink'] },
  { id: 'trilokpuri', name: 'Trilokpuri Sanjay Lake', lines: ['Pink'] },
  { id: 'east_vinod_nagar', name: 'East Vinod Nagar - Mayur Vihar-II', lines: ['Pink'] },
  { id: 'mandawali', name: 'Mandawali - West Vinod Nagar', lines: ['Pink'] },
  { id: 'ip_extension', name: 'IP Extension', lines: ['Pink'] },
  { id: 'karkarduma_court', name: 'Karkarduma Court', lines: ['Pink'] },
  { id: 'krishna_nagar', name: 'Krishna Nagar', lines: ['Pink'] },
  { id: 'east_azad_nagar', name: 'East Azad Nagar', lines: ['Pink'] },
  { id: 'jafrabad', name: 'Jaffrabad', lines: ['Pink'] },
  { id: 'maujpur', name: 'Maujpur - Babarpur', lines: ['Pink'] },
  { id: 'gokulpuri', name: 'Gokulpuri', lines: ['Pink'] },
  { id: 'johri_enclave', name: 'Johri Enclave', lines: ['Pink'] },
  { id: 'shiv_vihar', name: 'Shiv Vihar', lines: ['Pink'] },

  // Green Line (Main Line: Inderlok <-> Brigadier Hoshiyar Singh & Branch Line: Kirti Nagar <-> Ashok Park Main)
  { id: 'inderlok', name: 'Inderlok', lines: ['Red', 'Green'], isInterchange: true },
  { id: 'ashok_park_main', name: 'Ashok Park Main', lines: ['Green'], isInterchange: true },
  { id: 'punjabi_bagh', name: 'Punjabi Bagh', lines: ['Green'] },
  { id: 'punjabi_bagh_west', name: 'Punjabi Bagh West', lines: ['Pink', 'Green'], isInterchange: true },
  { id: 'shivaji_park', name: 'Shivaji Park', lines: ['Green'] },
  { id: 'madipur', name: 'Madipur', lines: ['Green'] },
  { id: 'paschim_vihar_east', name: 'Paschim Vihar East', lines: ['Green'] },
  { id: 'paschim_vihar_west', name: 'Paschim Vihar West', lines: ['Green'] },
  { id: 'peeragarhi', name: 'Peeragarhi', lines: ['Green'] },
  { id: 'udyog_nagar', name: 'Udyog Nagar', lines: ['Green'] },
  { id: 'surajmal_stadium', name: 'Maharaja Surajmal Stadium', lines: ['Green'] },
  { id: 'nangloi', name: 'Nangloi', lines: ['Green'] },
  { id: 'nangloi_rly', name: 'Nangloi Railway Station', lines: ['Green'] },
  { id: 'rajdhani_park', name: 'Rajdhani Park', lines: ['Green'] },
  { id: 'mundka', name: 'Mundka', lines: ['Green'] },
  { id: 'mundka_industrial_area', name: 'Mundka Industrial Area (MIA)', lines: ['Green'] },
  { id: 'ghevra', name: 'Ghevra', lines: ['Green'] },
  { id: 'tikri_kalan', name: 'Tikri Kalan', lines: ['Green'] },
  { id: 'tikri_border', name: 'Tikri Border', lines: ['Green'] },
  { id: 'shree_ram_sharma', name: 'Pandit Shree Ram Sharma', lines: ['Green'] },
  { id: 'bahadurgarh_city', name: 'Bahadurgarh City', lines: ['Green'] },
  { id: 'brigadier_hoshiyar_singh', name: 'Brigadier Hoshiyar Singh', lines: ['Green'] },
  { id: 'satguru_ram_singh_marg', name: 'Satguru Ram Singh Marg', lines: ['Green'] },

  // Airport Express / Orange
  { id: 'shivaji_stadium', name: 'Shivaji Stadium', lines: ['Orange'] },
  { id: 'dhaula_kuan', name: 'Dhaula Kuan', lines: ['Orange'], isInterchange: true },
  { id: 'aerocity', name: 'Delhi Aerocity', lines: ['Orange'] },
  { id: 'igi_airport', name: 'IGI Airport (Terminal 3)', lines: ['Orange'] },
  { id: 'yashobhoomi', name: 'Yashobhoomi Dwarka Sector 25', lines: ['Orange'] },

  // Grey Line
  { id: 'dwarka_grey', name: 'Dwarka', lines: ['Blue', 'Grey'], isInterchange: true },
  { id: 'nangli', name: 'Nangli', lines: ['Grey'] },
  { id: 'najafgarh', name: 'Najafgarh', lines: ['Grey'] },
  { id: 'dhansa_bus_stand', name: 'Dhansa Bus Stand', lines: ['Grey'] },

  // Aqua Line (Noida Metro)
  { id: 'noida_sec_51', name: 'Noida Sector 51', lines: ['Aqua'], isInterchange: true },
  { id: 'noida_sec_50', name: 'Noida Sector 50', lines: ['Aqua'] },
  { id: 'noida_sec_76', name: 'Noida Sector 76', lines: ['Aqua'] },
  { id: 'noida_sec_101', name: 'Noida Sector 101', lines: ['Aqua'] },
  { id: 'noida_sec_81', name: 'Noida Sector 81', lines: ['Aqua'] },
  { id: 'nsez', name: 'NSEZ', lines: ['Aqua'] },
  { id: 'noida_sec_83', name: 'Noida Sector 83', lines: ['Aqua'] },
  { id: 'noida_sec_137', name: 'Noida Sector 137', lines: ['Aqua'] },
  { id: 'noida_sec_142', name: 'Noida Sector 142', lines: ['Aqua'] },
  { id: 'noida_sec_143', name: 'Noida Sector 143', lines: ['Aqua'] },
  { id: 'noida_sec_144', name: 'Noida Sector 144', lines: ['Aqua'] },
  { id: 'noida_sec_145', name: 'Noida Sector 145', lines: ['Aqua'] },
  { id: 'noida_sec_146', name: 'Noida Sector 146', lines: ['Aqua'] },
  { id: 'noida_sec_147', name: 'Noida Sector 147', lines: ['Aqua'] },
  { id: 'noida_sec_148', name: 'Noida Sector 148', lines: ['Aqua'] },
  { id: 'knowledge_park_2', name: 'Knowledge Park II', lines: ['Aqua'] },
  { id: 'pari_chowk', name: 'Pari Chowk', lines: ['Aqua'] },
  { id: 'alpha_1', name: 'Alpha 1', lines: ['Aqua'] },
  { id: 'delta_1', name: 'Delta 1', lines: ['Aqua'] },
  { id: 'gnida_office', name: 'GNIDA Office', lines: ['Aqua'] },
  { id: 'depot_station', name: 'Depot Station', lines: ['Aqua'] },

  // Gurugram Rapid Metro
  { id: 'sector_55_56', name: 'Sector 55-56', lines: ['Rapid'] },
  { id: 'sector_54_chowk', name: 'Sector 54 Chowk', lines: ['Rapid'] },
  { id: 'sector_53_54', name: 'Sector 53-54', lines: ['Rapid'] },
  { id: 'sector_42_43', name: 'Sector 42-43', lines: ['Rapid'] },
  { id: 'phase_1', name: 'Phase 1', lines: ['Rapid'] },
  { id: 'phase_2', name: 'Phase 2', lines: ['Rapid'] },
  { id: 'belvedere_towers', name: 'Belvedere Towers', lines: ['Rapid'] },
  { id: 'cyber_city', name: 'Cyber City', lines: ['Rapid'] },
  { id: 'phase_3', name: 'Phase 3', lines: ['Rapid'] },
  { id: 'moulsari_avenue', name: 'Moulsari Avenue', lines: ['Rapid'] },

  // Magenta Line Additional
  { id: 'dabri_mor', name: 'Dabri Mor', lines: ['Magenta'] },
  { id: 'dashrathpuri', name: 'Dashrathpuri', lines: ['Magenta'] },
  { id: 'sadar_bazar', name: 'Sadar Bazar', lines: ['Magenta'] },
  { id: 'shankar_vihar', name: 'Shankar Vihar', lines: ['Magenta'] },
  { id: 'panchsheel_park', name: 'Panchsheel Park', lines: ['Magenta'] },
  { id: 'nehru_enclave', name: 'Nehru Enclave', lines: ['Magenta'] },
  { id: 'okhla_nsic', name: 'Okhla NSIC', lines: ['Magenta'] },
  { id: 'sukhdev_vihar', name: 'Sukhdev Vihar', lines: ['Magenta'] },
  { id: 'okhla_vihar', name: 'Okhla Vihar', lines: ['Magenta'] },
  { id: 'jasola_vihar_shaheen_bagh', name: 'Jasola Vihar Shaheen Bagh', lines: ['Magenta'] },
  { id: 'kalindi_kunj', name: 'Kalindi Kunj', lines: ['Magenta'] },
  { id: 'okhla_bird_sanctuary', name: 'Okhla Bird Sanctuary', lines: ['Magenta'] },

  // Red Line Additional
  { id: 'keshav_puram', name: 'Keshav Puram', lines: ['Red'] },
  { id: 'kanhaiya_nagar', name: 'Kanhaiya Nagar', lines: ['Red'] },
  { id: 'tis_hazari', name: 'Tis Hazari', lines: ['Red'] },
  { id: 'rajendra_nagar', name: 'Major Mohit Sharma Rajendra Nagar', lines: ['Red'] },
  { id: 'shyam_park', name: 'Shyam Park', lines: ['Red'] },

];

export const METRO_BRANCHES: { line: MetroLineId; stations: string[] }[] = [
  { line: 'Blue', stations: ['Yamuna Bank', 'Laxmi Nagar', 'Nirman Vihar', 'Preet Vihar', 'Karkarduma', 'Anand Vihar ISBT', 'Kaushambi', 'Vaishali'] },
  { line: 'Green', stations: ['Kirti Nagar', 'Satguru Ram Singh Marg', 'Ashok Park Main'] },
];

export const DEFAULT_RECENT_ROUTES: RecentRoute[] = [
  {
    id: 'rec_1',
    from: 'Hauz Khas',
    to: 'Rajiv Chowk',
    primaryLine: 'Yellow',
    durationMins: 22,
    fare: 30,
    timestamp: Date.now() - 3600000,
  },
  {
    id: 'rec_2',
    from: 'Noida City Ctr',
    to: 'Mandi House',
    primaryLine: 'Blue',
    durationMins: 35,
    fare: 50,
    timestamp: Date.now() - 7200000,
  },
];

export const DEFAULT_FAVORITES: FavoriteStation[] = [
  { id: 'fav_home', name: 'Home', stationName: 'Hauz Khas', iconName: 'home' },
  { id: 'fav_office', name: 'Office', stationName: 'Mandi House', iconName: 'work' },
  { id: 'fav_ndls', name: 'New Delhi', stationName: 'New Delhi', iconName: 'train', hasBadge: true },
];

export const SUGGESTED_STATIONS = [
  { name: 'Hauz Khas', lines: ['Yellow', 'Magenta'] },
  { name: 'Rajiv Chowk', lines: ['Blue', 'Yellow'] },
  { name: 'Kashmere Gate', lines: ['Red', 'Yellow', 'Violet'] },
];

export const RECENT_SEARCHES_DEFAULT = ['Noida Sector 18', 'Saket'];

export const METRO_LINE_SEQUENCES: Record<MetroLineId, string[]> = {
  Yellow: [
    'Samaypur Badli', 'Rohini Sector 18, 19', 'Haiderpur Badli Mor', 'Jahangirpuri',
    'Adarsh Nagar', 'Azadpur', 'Model Town', 'Guru Tegh Bahadur Nagar', 'Vishwavidyalaya',
    'Vidhan Sabha', 'Civil Lines', 'Kashmere Gate', 'Chandni Chowk', 'Chawri Bazar',
    'New Delhi', 'Rajiv Chowk', 'Patel Chowk', 'Central Secretariat', 'Udyog Bhawan',
    'Lok Kalyan Marg', 'Jor Bagh', 'Dilli Haat - INA', 'AIIMS', 'Green Park',
    'Hauz Khas', 'Malviya Nagar', 'Saket', 'Qutub Minar', 'Chhatarpur',
    'Sultanpur', 'Ghitorni', 'Arjan Garh', 'Guru Dronacharya', 'Sikanderpur',
    'MG Road', 'IFFCO Chowk', 'Millennium City Centre Gurugram'
  ],
  Blue: [
    'Dwarka Sector 21', 'Dwarka Sector 8', 'Dwarka Sector 9', 'Dwarka Sector 10',
    'Dwarka Sector 11', 'Dwarka Sector 12', 'Dwarka Sector 13', 'Dwarka Sector 14',
    'Dwarka', 'Dwarka Mor', 'Nawada', 'Uttam Nagar West', 'Uttam Nagar East',
    'Janakpuri West', 'Janakpuri East', 'Tilak Nagar', 'Subhash Nagar', 'Tagore Garden',
    'Rajouri Garden', 'Ramesh Nagar', 'Moti Nagar', 'Kirti Nagar', 'Shadipur',
    'Patel Nagar', 'Rajendra Place', 'Karol Bagh', 'Jhandewalan', 'R K Ashram Marg',
    'Rajiv Chowk', 'Barakhamba Road', 'Mandi House', 'Supreme Court (Pragati Maidan)',
    'Indraprastha', 'Yamuna Bank', 'Akshardham', 'Mayur Vihar Phase-1',
    'Mayur Vihar Extension', 'New Ashok Nagar', 'Noida Sector 15', 'Noida Sector 16',
    'Noida Sector 18', 'Botanical Garden', 'Golf Course', 'Noida City Centre',
    'Noida Sector 34', 'Noida Sector 52', 'Noida Sector 61', 'Noida Sector 59',
    'Noida Sector 62', 'Noida Electronic City'
  ],
  Red: [
    'Shaheed Sthal (New Bus Adda)',
    'Hindon River',
    'Mahanagar',
    'Shyam Park',
    'Major Mohit Sharma Rajendra Nagar',
    'Raj Bagh',
    'Shaheed Nagar',
    'Dilshad Garden',
    'Jhilmil',
    'Mansarovar Park',
    'Shahdara',
    'Welcome',
    'Seelampur',
    'Shastri Park',
    'Kashmere Gate',
    'Tis Hazari',
    'Pul Bangash',
    'Pratap Nagar',
    'Shastri Nagar',
    'Inderlok',
    'Kanhaiya Nagar',
    'Keshav Puram',
    'Netaji Subhash Place',
    'Shakurpur',
    'Kohat Enclave',
    'Pitam Pura',
    'Rohini East',
    'Rohini West',
    'Rithala'
  ],
  Violet: [
    'Kashmere Gate',
    'Lal Quila',
    'Jama Masjid',
    'Delhi Gate',
    'ITO',
    'Mandi House',
    'Supreme Court (Pragati Maidan)',
    'Janpath',
    'Central Secretariat',
    'Khan Market',
    'Jawaharlal Nehru Stadium',
    'Jangpura',
    'Lajpat Nagar',
    'Moolchand',
    'Kailash Colony',
    'Nehru Place',
    'Kalkaji Mandir',
    'Govind Puri',
    'Harkesh Nagar Okhla',
    'Jasola Apollo',
    'Sarita Vihar',
    'Mohan Estate',
    'Tughlakabad Station',
    'Badarpur Border',
    'Sarai',
    'NHPC Chowk',
    'Mewala Maharajpur',
    'Sector 28 (Faridabad)',
    'Badkal Mor',
    'Old Faridabad',
    'Neelam Chowk Ajronda',
    'Bata Chowk',
    'Escorts Mujesar',
    'Raja Nahar Singh (Ballabhgarh)'
  ],
  Magenta: [
    'Janakpuri West', 'Dabri Mor', 'Dashrathpuri', 'Palam', 'Sadar Bazar',
    'Terminal 1-IGI Airport', 'Shankar Vihar', 'Vasant Vihar', 'Munirka', 'R.K. Puram',
    'IIT Delhi', 'Hauz Khas', 'Panchsheel Park', 'Chirag Delhi', 'Greater Kailash',
    'Nehru Enclave', 'Kalkaji Mandir', 'Okhla NSIC', 'Sukhdev Vihar', 'Jamia Millia Islamia',
    'Okhla Vihar', 'Jasola Vihar Shaheen Bagh', 'Kalindi Kunj', 'Okhla Bird Sanctuary',
    'Botanical Garden'
  ],
  Pink: [
    'Majlis Park',
    'Azadpur',
    'Shalimar Bagh',
    'Netaji Subhash Place',
    'Shakurpur',
    'Punjabi Bagh West',
    'ESI - Basaidarapur',
    'Rajouri Garden',
    'Mayapuri',
    'Naraina Vihar',
    'Delhi Cantt.',
    'Durgabai Deshmukh South Campus',
    'Sir M. Vishweshwariah Moti Bagh',
    'Bhikaji Cama Place',
    'Sarojini Nagar',
    'Dilli Haat - INA',
    'South Extension',
    'Lajpat Nagar',
    'Vinobapuri',
    'Ashram',
    'Sarai Kale Khan - Nizamuddin',
    'Mayur Vihar Pocket-1',
    'Mayur Vihar Phase-1',
    'Trilokpuri Sanjay Lake',
    'East Vinod Nagar - Mayur Vihar-II',
    'Mandawali - West Vinod Nagar',
    'IP Extension',
    'Anand Vihar ISBT',
    'Karkarduma',
    'Karkarduma Court',
    'Krishna Nagar',
    'East Azad Nagar',
    'Welcome',
    'Jaffrabad',
    'Maujpur - Babarpur',
    'Gokulpuri',
    'Johri Enclave',
    'Shiv Vihar'
  ],
  Green: [
    'Inderlok',
    'Ashok Park Main',
    'Punjabi Bagh',
    'Punjabi Bagh West',
    'Shivaji Park',
    'Madipur',
    'Paschim Vihar East',
    'Paschim Vihar West',
    'Peeragarhi',
    'Udyog Nagar',
    'Maharaja Surajmal Stadium',
    'Nangloi',
    'Nangloi Railway Station',
    'Rajdhani Park',
    'Mundka',
    'Mundka Industrial Area (MIA)',
    'Ghevra',
    'Tikri Kalan',
    'Tikri Border',
    'Pandit Shree Ram Sharma',
    'Bahadurgarh City',
    'Brigadier Hoshiyar Singh'
  ],
  Orange: [
    'New Delhi', 'Shivaji Stadium', 'Dhaula Kuan', 'Delhi Aerocity',
    'IGI Airport (Terminal 3)', 'Dwarka Sector 21', 'Yashobhoomi Dwarka Sector 25'
  ],
  Grey: [
    'Dwarka', 'Nangli', 'Najafgarh', 'Dhansa Bus Stand'
  ],
  Aqua: [
    'Noida Sector 51', 'Noida Sector 50', 'Noida Sector 76', 'Noida Sector 101',
    'Noida Sector 81', 'NSEZ', 'Noida Sector 83', 'Noida Sector 137',
    'Noida Sector 142', 'Noida Sector 143', 'Noida Sector 144', 'Noida Sector 145',
    'Noida Sector 146', 'Noida Sector 147', 'Noida Sector 148', 'Knowledge Park II',
    'Pari Chowk', 'Alpha 1', 'Delta 1', 'GNIDA Office', 'Depot Station'
  ],
  Rapid: [
    'Sector 55-56', 'Sector 54 Chowk', 'Sector 53-54', 'Sector 42-43',
    'Phase 1', 'Sikanderpur', 'Phase 2', 'Belvedere Towers',
    'Cyber City', 'Phase 3', 'Moulsari Avenue'
  ]
};

// Master list of all Delhi & NCR Metro stations compiled from RAW_DELHI_STATIONS, METRO_LINE_SEQUENCES and METRO_BRANCHES
const stationMap = new Map<string, { id: string; name: string; lines: Set<MetroLineId> }>();
const getNormKey = (str: string) => str.toLowerCase().replace(/[^a-z0-9]/g, '');

// 1. Seed from RAW_DELHI_STATIONS
RAW_DELHI_STATIONS.forEach(s => {
  const normKey = getNormKey(s.name);
  stationMap.set(normKey, {
    id: s.id,
    name: s.name,
    lines: new Set<MetroLineId>(s.lines),
  });
});

// Helper to register line
const registerStationLine = (name: string, line: MetroLineId) => {
  const normKey = getNormKey(name);
  let entry = stationMap.get(normKey);
  if (!entry) {
    const id = name.toLowerCase().replace(/[^a-z0-9]/g, '_').replace(/_+/g, '_').replace(/^_+|_+$/g, '');
    entry = { id, name, lines: new Set<MetroLineId>() };
    stationMap.set(normKey, entry);
  }
  entry.lines.add(line);
};

// 2. Register from METRO_LINE_SEQUENCES
(Object.keys(METRO_LINE_SEQUENCES) as MetroLineId[]).forEach(line => {
  METRO_LINE_SEQUENCES[line].forEach(stName => registerStationLine(stName, line));
});

// 3. Register from METRO_BRANCHES
METRO_BRANCHES.forEach(({ line, stations }) => {
  stations.forEach(stName => registerStationLine(stName, line));
});

export const DELHI_STATIONS: Station[] = Array.from(stationMap.values()).map(s => {
  const linesArr = Array.from(s.lines);
  return {
    id: s.id,
    name: s.name,
    lines: linesArr,
    isInterchange: linesArr.length > 1,
  };
}).sort((a, b) => a.name.localeCompare(b.name));

// Dijkstra Pathfinding Algorithm for Metro Routes
export function calculateRoute(fromName: string, toName: string): RouteResultData {
  const cleanFrom = fromName.trim();
  const cleanTo = toName.trim();

  // Helper to find matching station object with fuzzy/alias matching
  const findStation = (query: string) => {
    const q = query.trim().toLowerCase();
    if (!q) return null;

    // 1. Exact match
    let found = DELHI_STATIONS.find(s => s.name.toLowerCase() === q);
    if (found) return found;

    // 2. Normalization (e.g. hoshiar -> hoshiyar, sec -> sector)
    const normQ = q.replace(/hoshiar/g, 'hoshiyar').replace(/\bsec\b/g, 'sector');
    found = DELHI_STATIONS.find(s => s.name.toLowerCase().replace(/hoshiar/g, 'hoshiyar').replace(/\bsec\b/g, 'sector') === normQ);
    if (found) return found;

    // 3. Starts with match
    found = DELHI_STATIONS.find(s => s.name.toLowerCase().startsWith(q));
    if (found) return found;

    // 4. Substring match
    found = DELHI_STATIONS.find(s => s.name.toLowerCase().includes(q) || normQ.includes(s.name.toLowerCase()));
    if (found) return found;

    return null;
  };

  const startSt = findStation(cleanFrom) || { id: 'custom_from', name: cleanFrom, lines: ['Yellow' as MetroLineId] };
  const endSt = findStation(cleanTo) || { id: 'custom_to', name: cleanTo, lines: ['Yellow' as MetroLineId] };

  if (startSt.name.toLowerCase() === endSt.name.toLowerCase()) {
    return {
      fromStation: startSt.name,
      toStation: endSt.name,
      totalTimeMins: 0,
      totalFare: 11,
      totalStations: 1,
      steps: [
        {
          id: 'step_same',
          stationName: startSt.name,
          line: startSt.lines[0] || 'Yellow',
          actionText: 'You are already at your destination station.',
          isStart: true,
          isEnd: true,
        }
      ]
    };
  }

  // Node identifier: "${stationName}::${lineId}"
  type NodeId = string;
  interface Edge {
    toNode: NodeId;
    toStation: string;
    line: MetroLineId;
    weight: number; // travel time or transfer penalty in minutes
    isTransfer: boolean;
  }

  const adjGraph: Map<NodeId, Edge[]> = new Map();

  const addGraphEdge = (
    st1: string,
    line1: MetroLineId,
    st2: string,
    line2: MetroLineId,
    weight: number,
    isTransfer: boolean
  ) => {
    const node1: NodeId = `${st1}::${line1}`;
    const node2: NodeId = `${st2}::${line2}`;

    if (!adjGraph.has(node1)) adjGraph.set(node1, []);
    if (!adjGraph.has(node2)) adjGraph.set(node2, []);

    const list1 = adjGraph.get(node1)!;
    if (!list1.some(e => e.toNode === node2)) {
      list1.push({ toNode: node2, toStation: st2, line: line2, weight, isTransfer });
    }

    const list2 = adjGraph.get(node2)!;
    if (!list2.some(e => e.toNode === node1)) {
      list2.push({ toNode: node1, toStation: st1, line: line1, weight, isTransfer });
    }
  };

  // 1. Add intra-line edges between consecutive stations
  (Object.keys(METRO_LINE_SEQUENCES) as MetroLineId[]).forEach(lineKey => {
    const seq = METRO_LINE_SEQUENCES[lineKey];
    for (let i = 0; i < seq.length - 1; i++) {
      addGraphEdge(seq[i], lineKey, seq[i + 1], lineKey, 2, false); // 2 mins per station hop
    }
  });

  // 2. Add branch line edges
  METRO_BRANCHES.forEach(({ line, stations }) => {
    for (let i = 0; i < stations.length - 1; i++) {
      addGraphEdge(stations[i], line, stations[i + 1], line, 2, false);
    }
  });

  // 3. Add interchange edges between different lines at the same station
  // Penalty for switching lines: 8 minutes (drives pathfinder to favor direct / minimal transfers)
  const INTERCHANGE_PENALTY = 8;
  DELHI_STATIONS.forEach(st => {
    if (st.lines.length > 1) {
      for (let i = 0; i < st.lines.length; i++) {
        for (let j = i + 1; j < st.lines.length; j++) {
          addGraphEdge(st.name, st.lines[i], st.name, st.lines[j], INTERCHANGE_PENALTY, true);
        }
      }
    }
  });

  // 4. Add special cross-station pedestrian walkway transfers
  addGraphEdge('Noida Sector 52', 'Blue', 'Noida Sector 51', 'Aqua', 8, true);
  addGraphEdge('Dhaula Kuan', 'Orange', 'Durgabai Deshmukh South Campus', 'Pink', 10, true);
  addGraphEdge('Punjabi Bagh', 'Green', 'Punjabi Bagh West', 'Pink', 8, true);

  // Run Dijkstra's Algorithm
  const distMap = new Map<NodeId, number>();
  const pq: {
    node: NodeId;
    dist: number;
    path: { station: string; line: MetroLineId; isTransfer: boolean }[];
  }[] = [];

  // Seed start nodes for each line serving the start station
  startSt.lines.forEach(l => {
    const startNode: NodeId = `${startSt.name}::${l}`;
    distMap.set(startNode, 0);
    pq.push({
      node: startNode,
      dist: 0,
      path: [{ station: startSt.name, line: l, isTransfer: false }]
    });
  });

  let optimalPath: { station: string; line: MetroLineId; isTransfer: boolean }[] | null = null;

  while (pq.length > 0) {
    pq.sort((a, b) => a.dist - b.dist);
    const curr = pq.shift()!;

    const [currStation] = curr.node.split('::') as [string, MetroLineId];

    // Check if reached target station
    if (currStation.toLowerCase() === endSt.name.toLowerCase()) {
      optimalPath = curr.path;
      break;
    }

    if (curr.dist > (distMap.get(curr.node) ?? Infinity)) {
      continue;
    }

    const neighbors = adjGraph.get(curr.node) || [];
    for (const edge of neighbors) {
      const newDist = curr.dist + edge.weight;
      if (newDist < (distMap.get(edge.toNode) ?? Infinity)) {
        distMap.set(edge.toNode, newDist);
        pq.push({
          node: edge.toNode,
          dist: newDist,
          path: [...curr.path, { station: edge.toStation, line: edge.line, isTransfer: edge.isTransfer }]
        });
      }
    }
  }

  // Fallback if no path produced
  if (!optimalPath || optimalPath.length <= 1) {
    const commonLine = startSt.lines.find(l => endSt.lines.includes(l)) || startSt.lines[0] || 'Yellow';
    return {
      fromStation: startSt.name,
      toStation: endSt.name,
      totalTimeMins: 20,
      totalFare: 30,
      totalStations: 6,
      steps: [
        {
          id: 'step_fb_1',
          stationName: startSt.name,
          line: commonLine,
          direction: `Board towards ${endSt.name}`,
          actionText: `Board towards ${endSt.name}`,
          subText: '6 Stations • 20 mins',
          stationCount: 6,
          durationMins: 20,
          isStart: true,
          intermediateStations: ['Central Hub', 'City Station'],
        },
        {
          id: 'step_fb_2',
          stationName: endSt.name,
          line: commonLine,
          actionText: 'Destination Reached',
          isEnd: true,
        }
      ]
    };
  }

  // Helper to calculate direction (terminus) for a segment on a given line
  const getSegmentDirection = (segStart: string, segEnd: string, line: MetroLineId): string => {
    // Check main line sequence
    const seq = METRO_LINE_SEQUENCES[line] || [];
    let idxStart = seq.indexOf(segStart);
    let idxEnd = seq.indexOf(segEnd);

    if (idxStart !== -1 && idxEnd !== -1) {
      return idxEnd > idxStart ? seq[seq.length - 1] : seq[0];
    }

    // Check branch line sequence if available
    const branches = METRO_BRANCHES.filter(b => b.line === line);
    for (const branch of branches) {
      const bSeq = branch.stations;
      idxStart = bSeq.indexOf(segStart);
      idxEnd = bSeq.indexOf(segEnd);
      if (idxStart !== -1 && idxEnd !== -1) {
        return idxEnd > idxStart ? bSeq[bSeq.length - 1] : bSeq[0];
      }
      if (idxStart !== -1) {
        return bSeq[bSeq.length - 1];
      }
      if (idxEnd !== -1) {
        return bSeq[0];
      }
    }

    return seq[seq.length - 1] || 'Destination';
  };

  // Convert raw node path into structured journey steps
  const steps: JourneyStep[] = [];
  let currentSegNodes: string[] = [optimalPath[0].station];
  let currentLine = optimalPath[0].line;

  for (let i = 1; i < optimalPath.length; i++) {
    const item = optimalPath[i];

    if (item.isTransfer || item.line !== currentLine) {
      // Complete current travel segment
      const segStartName = currentSegNodes[0];
      const segEndName = currentSegNodes[currentSegNodes.length - 1];
      const stationCount = Math.max(1, currentSegNodes.length - 1);
      const durationMins = stationCount * 2;
      const directionStation = getSegmentDirection(segStartName, segEndName, currentLine);
      const lineObj = METRO_LINES[currentLine] || METRO_LINES.Yellow;

      steps.push({
        id: `step_${steps.length + 1}`,
        stationName: segStartName,
        line: currentLine,
        direction: `Board towards ${directionStation}`,
        actionText: steps.length === 0 
          ? `Board ${lineObj.name} towards ${directionStation}`
          : `Take ${lineObj.name} towards ${directionStation}`,
        subText: `${stationCount} Stations • ${durationMins} mins`,
        stationCount,
        durationMins,
        isStart: steps.length === 0,
        intermediateStations: currentSegNodes.slice(1, -1),
      });

      // Add Interchange Step
      const interchangeStation = item.station;
      const nextLine = item.line;
      const nextLineObj = METRO_LINES[nextLine] || METRO_LINES.Yellow;

      steps.push({
        id: `step_${steps.length + 1}`,
        stationName: interchangeStation,
        line: nextLine,
        actionText: `Change to ${nextLineObj.name}`,
        subText: '3-5 mins walk transfer',
        walkMins: 4,
        isInterchange: true,
      });

      // Reset for next segment
      currentLine = nextLine;
      currentSegNodes = [interchangeStation];
      if (item.station !== segEndName) {
        currentSegNodes.push(item.station);
      }
    } else {
      if (currentSegNodes[currentSegNodes.length - 1] !== item.station) {
        currentSegNodes.push(item.station);
      }
    }
  }

  // Final Segment
  if (currentSegNodes.length > 1) {
    const segStartName = currentSegNodes[0];
    const segEndName = currentSegNodes[currentSegNodes.length - 1];
    const stationCount = currentSegNodes.length - 1;
    const durationMins = stationCount * 2;
    const directionStation = getSegmentDirection(segStartName, segEndName, currentLine);
    const lineObj = METRO_LINES[currentLine] || METRO_LINES.Yellow;

    steps.push({
      id: `step_${steps.length + 1}`,
      stationName: segStartName,
      line: currentLine,
      direction: `Board towards ${directionStation}`,
      actionText: steps.length === 0 
        ? `Board ${lineObj.name} towards ${directionStation}`
        : `Continue on ${lineObj.name} towards ${directionStation}`,
      subText: `${stationCount} Stations • ${durationMins} mins`,
      stationCount,
      durationMins,
      isStart: steps.length === 0,
      intermediateStations: currentSegNodes.slice(1, -1),
    });
  }

  // Final Destination Step
  steps.push({
    id: `step_end`,
    stationName: endSt.name,
    line: currentLine,
    actionText: 'Destination Reached',
    isEnd: true,
  });

  // Calculate total stations and fare according to DMRC Matrix algorithm
  const uniqueStations = new Set(optimalPath.map(p => p.station)).size;
  const totalTimeMins = steps.reduce((sum, s) => sum + (s.durationMins || 0) + (s.walkMins || 0), 0);
  const stationHops = Math.max(1, uniqueStations - 1);
  const estimatedDistanceKm = Number((stationHops * 1.25).toFixed(1));

  // Official DMRC Fare Matrix Slabs (Standard Working Days Token/QR Fare & Time Limit)
  let totalFare = 11;
  let timeLimitMins = 65;

  if (estimatedDistanceKm <= 2) {
    totalFare = 11;
    timeLimitMins = 65;
  } else if (estimatedDistanceKm <= 5) {
    totalFare = 21;
    timeLimitMins = 65;
  } else if (estimatedDistanceKm <= 12) {
    totalFare = 32;
    timeLimitMins = 65;
  } else if (estimatedDistanceKm <= 21) {
    totalFare = 43;
    timeLimitMins = 100;
  } else if (estimatedDistanceKm <= 32) {
    totalFare = 54;
    timeLimitMins = 180;
  } else {
    totalFare = 64;
    timeLimitMins = 180;
  }

  // 10% Smart Card / NCMC discount
  const smartCardFare = Math.round(totalFare * 0.9);

  return {
    fromStation: startSt.name,
    toStation: endSt.name,
    totalTimeMins,
    totalFare,
    smartCardFare,
    timeLimitMins,
    estimatedDistanceKm,
    totalStations: uniqueStations,
    steps,
  };
}


// Map coordinates and rich landmarks for stations
const STATION_DETAILS_MAP: Record<string, Partial<StationDetail>> = {
  'Hauz Khas': {
    coordinates: { lat: 28.5432, lng: 77.2064 },
    gateCount: 4,
    parkingAvailable: true,
    contactNumber: '+91 11 2656 4321',
    platforms: [
      { number: 1, destination: 'Samaypur Badli', line: 'Yellow' },
      { number: 2, destination: 'HUDA City Centre', line: 'Yellow' },
      { number: 3, destination: 'Botanical Garden', line: 'Magenta' },
      { number: 4, destination: 'Janakpuri West', line: 'Magenta' },
    ],
    landmarks: [
      { id: 'hk_1', name: 'Hauz Khas Fort & Lake', category: 'Monument', distanceText: '450 m', walkMins: 6, direction: 'North-West', xOffset: -28, yOffset: -32, description: 'Historic 14th-century medieval complex with reservoir and royal tomb.' },
      { id: 'hk_2', name: 'IIT Delhi Main Campus', category: 'University', distanceText: '750 m', walkMins: 9, direction: 'South-West', xOffset: -32, yOffset: 24, description: 'Premier technology institute campus and research park.' },
      { id: 'hk_3', name: 'Deer Park & Rose Garden', category: 'Park', distanceText: '600 m', walkMins: 8, direction: 'North', xOffset: 8, yOffset: -36, description: 'Sprawling natural park with spotted deer enclosure and duck lake.' },
      { id: 'hk_4', name: 'Aurobindo Market', category: 'Shopping', distanceText: '350 m', walkMins: 4, direction: 'East', xOffset: 34, yOffset: 12, description: 'Popular neighborhood commercial center with cafes and bakeries.' },
    ]
  },
  'Rajiv Chowk': {
    coordinates: { lat: 28.6328, lng: 77.2197 },
    gateCount: 8,
    parkingAvailable: false,
    contactNumber: '+91 11 2341 7890',
    platforms: [
      { number: 1, destination: 'Samaypur Badli', line: 'Yellow' },
      { number: 2, destination: 'HUDA City Centre', line: 'Yellow' },
      { number: 3, destination: 'Noida Electronic City / Vaishali', line: 'Blue' },
      { number: 4, destination: 'Dwarka Sector 21', line: 'Blue' },
    ],
    landmarks: [
      { id: 'rc_1', name: 'Connaught Place Inner Circle', category: 'Shopping', distanceText: '100 m', walkMins: 2, direction: 'Center', xOffset: 0, yOffset: -22, description: 'Iconic colonnaded Georgian-style shopping district and financial hub.' },
      { id: 'rc_2', name: 'Palika Bazaar', category: 'Shopping', distanceText: '200 m', walkMins: 3, direction: 'South', xOffset: -18, yOffset: 28, description: 'Air-conditioned underground shopping market for electronics and clothes.' },
      { id: 'rc_3', name: 'Janpath Market', category: 'Shopping', distanceText: '450 m', walkMins: 6, direction: 'South-East', xOffset: 32, yOffset: 30, description: 'Famous handicraft street market and boutique shopping arcade.' },
      { id: 'rc_4', name: 'Central Park CP', category: 'Park', distanceText: '150 m', walkMins: 2, direction: 'North', xOffset: 22, yOffset: -30, description: 'Lush green circular park with massive Indian national flag.' },
    ]
  },
  'Kashmere Gate': {
    coordinates: { lat: 28.6675, lng: 77.2285 },
    gateCount: 7,
    parkingAvailable: true,
    contactNumber: '+91 11 2386 1122',
    platforms: [
      { number: 1, destination: 'Rithala', line: 'Red' },
      { number: 2, destination: 'Shaheed Sthal', line: 'Red' },
      { number: 3, destination: 'HUDA City Centre', line: 'Yellow' },
      { number: 4, destination: 'Samaypur Badli', line: 'Yellow' },
      { number: 5, destination: 'Raja Nahar Singh', line: 'Violet' },
    ],
    landmarks: [
      { id: 'kg_1', name: 'ISBT Maharana Pratap Bus Depot', category: 'Transport', distanceText: '200 m', walkMins: 3, direction: 'East', xOffset: 36, yOffset: -12, description: 'Delhi’s largest inter-state bus terminal serving northern India.' },
      { id: 'kg_2', name: 'St. James Church', category: 'Monument', distanceText: '400 m', walkMins: 5, direction: 'South', xOffset: -12, yOffset: 34, description: 'One of the oldest churches in Delhi built in 1836.' },
      { id: 'kg_3', name: 'Old Delhi Railway Station', category: 'Transport', distanceText: '1.1 km', walkMins: 14, direction: 'South-West', xOffset: -38, yOffset: 26, description: 'Major historical railway hub handling interstate passenger trains.' },
    ]
  },
  'Central Secretariat': {
    coordinates: { lat: 28.6186, lng: 77.2131 },
    gateCount: 5,
    parkingAvailable: false,
    contactNumber: '+91 11 2307 9988',
    platforms: [
      { number: 1, destination: 'Samaypur Badli', line: 'Yellow' },
      { number: 2, destination: 'HUDA City Centre', line: 'Yellow' },
      { number: 3, destination: 'Kashmere Gate', line: 'Violet' },
      { number: 4, destination: 'Raja Nahar Singh', line: 'Violet' },
    ],
    landmarks: [
      { id: 'cs_1', name: 'Rashtrapati Bhavan', category: 'Monument', distanceText: '900 m', walkMins: 11, direction: 'West', xOffset: -38, yOffset: -8, description: 'Official residence of the President of India located on Raisina Hill.' },
      { id: 'cs_2', name: 'Kartavya Path & India Gate', category: 'Monument', distanceText: '1.2 km', walkMins: 15, direction: 'East', xOffset: 38, yOffset: 12, description: 'Grand ceremonial avenue and war memorial dedicated to Indian soldiers.' },
      { id: 'cs_3', name: 'Krishi & Shastri Bhawan', category: 'Office', distanceText: '300 m', walkMins: 4, direction: 'North', xOffset: -10, yOffset: -34, description: 'Key Union Ministry secretariat complexes.' },
    ]
  },
  'Dilli Haat INA': {
    coordinates: { lat: 28.5746, lng: 77.2093 },
    gateCount: 4,
    parkingAvailable: true,
    contactNumber: '+91 11 2467 5544',
    platforms: [
      { number: 1, destination: 'Samaypur Badli', line: 'Yellow' },
      { number: 2, destination: 'HUDA City Centre', line: 'Yellow' },
      { number: 3, destination: 'Majlis Park', line: 'Pink' },
      { number: 4, destination: 'Shiv Vihar', line: 'Pink' },
    ],
    landmarks: [
      { id: 'ina_1', name: 'Dilli Haat Food & Crafts Bazaar', category: 'Shopping', distanceText: '150 m', walkMins: 2, direction: 'North', xOffset: -18, yOffset: -32, description: 'Open-air craft bazaar and regional food plaza.' },
      { id: 'ina_2', name: 'INA Fresh Food Market', category: 'Shopping', distanceText: '250 m', walkMins: 3, direction: 'South', xOffset: 24, yOffset: 28, description: 'Famous gourmet food, spice, and imported goods market.' },
      { id: 'ina_3', name: 'AIIMS Hospital Complex', category: 'Hospital', distanceText: '700 m', walkMins: 9, direction: 'South', xOffset: -28, yOffset: 36, description: 'India’s premier medical institute and hospital.' },
    ]
  },
  'New Delhi': {
    coordinates: { lat: 28.6427, lng: 77.2210 },
    gateCount: 6,
    parkingAvailable: true,
    contactNumber: '+91 11 2321 0000',
    platforms: [
      { number: 1, destination: 'Samaypur Badli', line: 'Yellow' },
      { number: 2, destination: 'HUDA City Centre', line: 'Yellow' },
      { number: 3, destination: 'IGI Airport / Dwarka Sec 21', line: 'Orange' },
    ],
    landmarks: [
      { id: 'nd_1', name: 'New Delhi Railway Station (Ajmeri Gate)', category: 'Transport', distanceText: '100 m', walkMins: 2, direction: 'East', xOffset: 36, yOffset: 0, description: 'Direct skywalk connected to NDLS railway platforms.' },
      { id: 'nd_2', name: 'Paharganj Main Bazaar', category: 'Shopping', distanceText: '400 m', walkMins: 5, direction: 'West', xOffset: -36, yOffset: -20, description: 'Bustling budget travel district with global cuisine and leather goods.' },
      { id: 'nd_3', name: 'GB Road Heritage District', category: 'Monument', distanceText: '650 m', walkMins: 8, direction: 'South-East', xOffset: 28, yOffset: 34, description: 'Historic bazaar area near Ajmeri Gate monument.' },
    ]
  },
  'IGI Airport': {
    coordinates: { lat: 28.5562, lng: 77.0999 },
    gateCount: 3,
    parkingAvailable: true,
    contactNumber: '+91 11 4768 6000',
    platforms: [
      { number: 1, destination: 'New Delhi Railway Station', line: 'Orange' },
      { number: 2, destination: 'Dwarka Sector 21', line: 'Orange' },
    ],
    landmarks: [
      { id: 'igi_1', name: 'Terminal 3 Departures', category: 'Transport', distanceText: '120 m', walkMins: 2, direction: 'West', xOffset: -32, yOffset: -10, description: 'Direct indoor air-conditioned moving walkway connection.' },
      { id: 'igi_2', name: 'Terminal 2 Domestic', category: 'Transport', distanceText: '350 m', walkMins: 4, direction: 'North-West', xOffset: -36, yOffset: -32, description: 'Short covered walkway to Domestic Terminal 2.' },
      { id: 'igi_3', name: 'Aerocity Hotel District', category: 'Office', distanceText: '1.4 km', walkMins: 5, direction: 'East', xOffset: 38, yOffset: 20, description: 'Luxury hotel precinct and Worldmark corporate complex.' },
    ]
  }
};

export function getStationDetails(stationName: string): StationDetail {
  const stationObj = DELHI_STATIONS.find(s => s.name.toLowerCase() === stationName.toLowerCase()) || {
    id: stationName.toLowerCase().replace(/\s+/g, '_'),
    name: stationName,
    lines: ['Yellow' as MetroLineId],
    isInterchange: false,
  };

  const knownDetails = STATION_DETAILS_MAP[stationObj.name] || {};

  const defaultCoordinates = knownDetails.coordinates || {
    lat: 28.6139 + (Math.random() * 0.08 - 0.04),
    lng: 77.2090 + (Math.random() * 0.08 - 0.04),
  };

  const defaultPlatforms = knownDetails.platforms || [
    { number: 1, destination: 'Terminal A', line: stationObj.lines[0] },
    { number: 2, destination: 'Terminal B', line: stationObj.lines[0] },
  ];

  const defaultFacilities: StationFacility[] = [
    { id: 'fac_lift', name: 'Elevators / Lifts', icon: 'elevator', available: true },
    { id: 'fac_esc', name: 'Escalators', icon: 'escalator', available: true },
    { id: 'fac_card', name: 'Smart Card Vending', icon: 'credit-card', available: true },
    { id: 'fac_atm', name: 'ATM Machine', icon: 'atm', available: true },
    { id: 'fac_park', name: 'Parking Lot', icon: 'parking', available: knownDetails.parkingAvailable ?? true },
    { id: 'fac_wash', name: 'Restrooms', icon: 'toilet', available: true },
    { id: 'fac_aid', name: 'First Aid Booth', icon: 'first-aid', available: true },
    { id: 'fac_wheel', name: 'Wheelchair Access', icon: 'accessibility', available: true },
  ];

  const defaultLandmarks: Landmark[] = knownDetails.landmarks || [
    { id: 'lm_1', name: `${stationObj.name} City Plaza`, category: 'Shopping', distanceText: '250 m', walkMins: 3, direction: 'North-East', xOffset: 28, yOffset: -24, description: 'Commercial center and food stalls.' },
    { id: 'lm_2', name: `${stationObj.name} Civic Park`, category: 'Park', distanceText: '400 m', walkMins: 5, direction: 'North-West', xOffset: -30, yOffset: -28, description: 'Community walking green space.' },
    { id: 'lm_3', name: 'Metro Bus Connection Point', category: 'Transport', distanceText: '150 m', walkMins: 2, direction: 'South', xOffset: -12, yOffset: 32, description: 'Feeder bus stop and auto-rickshaw stand.' },
    { id: 'lm_4', name: 'District Multi-specialty Clinic', category: 'Hospital', distanceText: '600 m', walkMins: 8, direction: 'South-East', xOffset: 32, yOffset: 30, description: 'Healthcare center and diagnostic laboratory.' },
  ];

  return {
    ...stationObj,
    coordinates: defaultCoordinates,
    platforms: defaultPlatforms,
    landmarks: defaultLandmarks,
    facilities: defaultFacilities,
    parkingAvailable: knownDetails.parkingAvailable ?? true,
    gateCount: knownDetails.gateCount ?? 4,
    contactNumber: knownDetails.contactNumber ?? '+91 11 2341 0000',
  };
}
