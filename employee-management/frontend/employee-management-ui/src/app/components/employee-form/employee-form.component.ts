import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators,
         AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';
import { DEPARTMENTS } from '../../models/employee.model';

// ── Country / City / Phone data ────────────────────────────────────────────

export interface CountryData {
  name: string;
  code: string;       // ISO country code
  dialCode: string;   // e.g. +91
  cities: string[];
}

export const COUNTRY_DATA: CountryData[] = [
  { name: 'India',          code: 'IN', dialCode: '+91',  cities: ['Mumbai','Delhi','Bangalore','Hyderabad','Chennai','Kolkata','Pune','Ahmedabad','Jaipur','Surat','Lucknow','Nagpur','Nashik','Indore','Bhopal','Coimbatore','Visakhapatnam','Vadodara','Patna','Ludhiana'] },
  { name: 'United States',  code: 'US', dialCode: '+1',   cities: ['New York','Los Angeles','Chicago','Houston','Phoenix','Philadelphia','San Antonio','San Diego','Dallas','San Jose','Austin','Jacksonville','Fort Worth','Columbus','Charlotte','Indianapolis','San Francisco','Seattle','Denver','Washington DC'] },
  { name: 'United Kingdom', code: 'GB', dialCode: '+44',  cities: ['London','Manchester','Birmingham','Glasgow','Liverpool','Edinburgh','Bristol','Leeds','Sheffield','Cardiff','Bradford','Coventry','Nottingham','Leicester','Sunderland','Belfast','Brighton','Hull','Plymouth','Wolverhampton'] },
  { name: 'Australia',      code: 'AU', dialCode: '+61',  cities: ['Sydney','Melbourne','Brisbane','Perth','Adelaide','Gold Coast','Canberra','Newcastle','Wollongong','Logan','Geelong','Hobart','Townsville','Cairns','Toowoomba','Darwin','Ballarat','Bendigo','Launceston','Mackay'] },
  { name: 'Canada',         code: 'CA', dialCode: '+1',   cities: ['Toronto','Montreal','Vancouver','Calgary','Edmonton','Ottawa','Winnipeg','Quebec City','Hamilton','Kitchener','London','Victoria','Halifax','Oshawa','Windsor','Saskatoon','Regina','St. Johns','Barrie','Kelowna'] },
  { name: 'Germany',        code: 'DE', dialCode: '+49',  cities: ['Berlin','Hamburg','Munich','Cologne','Frankfurt','Stuttgart','Düsseldorf','Dortmund','Essen','Leipzig','Bremen','Dresden','Hanover','Nuremberg','Duisburg','Bochum','Wuppertal','Bielefeld','Bonn','Münster'] },
  { name: 'France',         code: 'FR', dialCode: '+33',  cities: ['Paris','Marseille','Lyon','Toulouse','Nice','Nantes','Strasbourg','Montpellier','Bordeaux','Lille','Rennes','Reims','Le Havre','Saint-Étienne','Toulon','Grenoble','Dijon','Angers','Nîmes','Villeurbanne'] },
  { name: 'Japan',          code: 'JP', dialCode: '+81',  cities: ['Tokyo','Yokohama','Osaka','Nagoya','Sapporo','Fukuoka','Kobe','Kyoto','Kawasaki','Saitama','Hiroshima','Sendai','Kitakyushu','Chiba','Sakai','Kumamoto','Okayama','Sagamihara','Hamamatsu','Shizuoka'] },
  { name: 'China',          code: 'CN', dialCode: '+86',  cities: ['Shanghai','Beijing','Guangzhou','Shenzhen','Chengdu','Tianjin','Wuhan','Chongqing','Nanjing','Xi\'an','Hangzhou','Dongguan','Harbin','Zhengzhou','Qingdao','Shenyang','Foshan','Kunming','Changsha','Jinan'] },
  { name: 'Brazil',         code: 'BR', dialCode: '+55',  cities: ['São Paulo','Rio de Janeiro','Brasília','Salvador','Fortaleza','Belo Horizonte','Manaus','Curitiba','Recife','Goiânia','Porto Alegre','Belém','Guarulhos','Campinas','São Luís','São Gonçalo','Maceió','Duque de Caxias','Natal','Teresina'] },
  { name: 'Russia',         code: 'RU', dialCode: '+7',   cities: ['Moscow','Saint Petersburg','Novosibirsk','Yekaterinburg','Nizhny Novgorod','Kazan','Chelyabinsk','Omsk','Samara','Rostov-on-Don','Ufa','Krasnoyarsk','Voronezh','Perm','Volgograd','Krasnodar','Saratov','Tyumen','Tolyatti','Izhevsk'] },
  { name: 'South Africa',   code: 'ZA', dialCode: '+27',  cities: ['Johannesburg','Cape Town','Durban','Pretoria','Port Elizabeth','Bloemfontein','East London','Nelspruit','Polokwane','Kimberley','Rustenburg','George','Pietermaritzburg','Uitenhage','Soweto','Benoni','Tembisa','Vereeniging','Boksburg','Welkom'] },
  { name: 'Singapore',      code: 'SG', dialCode: '+65',  cities: ['Singapore'] },
  { name: 'UAE',            code: 'AE', dialCode: '+971', cities: ['Dubai','Abu Dhabi','Sharjah','Al Ain','Ajman','Ras Al Khaimah','Fujairah','Umm Al Quwain','Khor Fakkan','Kalba'] },
  { name: 'Saudi Arabia',   code: 'SA', dialCode: '+966', cities: ['Riyadh','Jeddah','Mecca','Medina','Dammam','Khobar','Tabuk','Buraidah','Khamis Mushait','Hofuf'] },
  { name: 'Pakistan',       code: 'PK', dialCode: '+92',  cities: ['Karachi','Lahore','Faisalabad','Rawalpindi','Gujranwala','Peshawar','Multan','Hyderabad','Islamabad','Quetta'] },
  { name: 'Bangladesh',     code: 'BD', dialCode: '+880', cities: ['Dhaka','Chittagong','Sylhet','Rajshahi','Khulna','Comilla','Mymensingh','Narayanganj','Barishal','Rangpur'] },
  { name: 'Sri Lanka',      code: 'LK', dialCode: '+94',  cities: ['Colombo','Kandy','Galle','Jaffna','Negombo','Batticaloa','Anuradhapura','Trincomalee','Ratnapura','Kurunegala'] },
  { name: 'Nepal',          code: 'NP', dialCode: '+977', cities: ['Kathmandu','Pokhara','Lalitpur','Bharatpur','Biratnagar','Birgunj','Dharan','Butwal','Hetauda','Janakpur'] },
  { name: 'Indonesia',      code: 'ID', dialCode: '+62',  cities: ['Jakarta','Surabaya','Bandung','Bekasi','Medan','Tangerang','Depok','Semarang','Palembang','Makassar'] },
  { name: 'Malaysia',       code: 'MY', dialCode: '+60',  cities: ['Kuala Lumpur','Penang','Johor Bahru','Ipoh','Shah Alam','Petaling Jaya','Kuching','Kota Kinabalu','Subang Jaya','Ampang'] },
  { name: 'Philippines',    code: 'PH', dialCode: '+63',  cities: ['Manila','Quezon City','Davao','Caloocan','Cebu City','Zamboanga','Taguig','Antipolo','Pasig','Cagayan de Oro'] },
  { name: 'Thailand',       code: 'TH', dialCode: '+66',  cities: ['Bangkok','Chiang Mai','Pattaya','Hat Yai','Nakhon Ratchasima','Udon Thani','Khon Kaen','Chiang Rai','Nonthaburi','Pak Kret'] },
  { name: 'Vietnam',        code: 'VN', dialCode: '+84',  cities: ['Ho Chi Minh City','Hanoi','Da Nang','Hai Phong','Can Tho','Bien Hoa','Hue','Nha Trang','Buon Ma Thuot','Quy Nhon'] },
  { name: 'South Korea',    code: 'KR', dialCode: '+82',  cities: ['Seoul','Busan','Incheon','Daegu','Daejeon','Gwangju','Suwon','Ulsan','Changwon','Seongnam'] },
  { name: 'Mexico',         code: 'MX', dialCode: '+52',  cities: ['Mexico City','Guadalajara','Monterrey','Puebla','Tijuana','Toluca','León','Ciudad Juárez','Torreón','San Luis Potosí'] },
  { name: 'Argentina',      code: 'AR', dialCode: '+54',  cities: ['Buenos Aires','Córdoba','Rosario','Mendoza','La Plata','San Miguel de Tucumán','Mar del Plata','Salta','Santa Fe','San Juan'] },
  { name: 'Colombia',       code: 'CO', dialCode: '+57',  cities: ['Bogotá','Medellín','Cali','Barranquilla','Cartagena','Cúcuta','Bucaramanga','Pereira','Santa Marta','Ibagué'] },
  { name: 'Egypt',          code: 'EG', dialCode: '+20',  cities: ['Cairo','Alexandria','Giza','Port Said','Suez','Luxor','Asyut','Mansoura','Tanta','Faiyum'] },
  { name: 'Nigeria',        code: 'NG', dialCode: '+234', cities: ['Lagos','Kano','Ibadan','Abuja','Port Harcourt','Benin City','Maiduguri','Zaria','Aba','Jos'] },
  { name: 'Kenya',          code: 'KE', dialCode: '+254', cities: ['Nairobi','Mombasa','Kisumu','Nakuru','Eldoret','Thika','Malindi','Kitale','Garissa','Kakamega'] },
  { name: 'Ghana',          code: 'GH', dialCode: '+233', cities: ['Accra','Kumasi','Tamale','Takoradi','Ashaiman','Sunyani','Cape Coast','Obuasi','Tema','Teshie'] },
  { name: 'Ethiopia',       code: 'ET', dialCode: '+251', cities: ['Addis Ababa','Dire Dawa','Mekelle','Gondar','Hawassa','Bahir Dar','Dessie','Jimma','Jijiga','Shashemene'] },
  { name: 'Turkey',         code: 'TR', dialCode: '+90',  cities: ['Istanbul','Ankara','Izmir','Bursa','Adana','Gaziantep','Konya','Antalya','Kayseri','Mersin'] },
  { name: 'Iran',           code: 'IR', dialCode: '+98',  cities: ['Tehran','Mashhad','Isfahan','Karaj','Tabriz','Shiraz','Ahvaz','Qom','Kermanshah','Rasht'] },
  { name: 'Iraq',           code: 'IQ', dialCode: '+964', cities: ['Baghdad','Basra','Mosul','Erbil','Najaf','Karbala','Sulaymaniyah','Kirkuk','Fallujah','Ramadi'] },
  { name: 'Israel',         code: 'IL', dialCode: '+972', cities: ['Jerusalem','Tel Aviv','Haifa','Rishon LeZion','Petah Tikva','Ashdod','Netanya','Beersheba','Holon','Bnei Brak'] },
  { name: 'Italy',          code: 'IT', dialCode: '+39',  cities: ['Rome','Milan','Naples','Turin','Palermo','Genoa','Bologna','Florence','Bari','Catania'] },
  { name: 'Spain',          code: 'ES', dialCode: '+34',  cities: ['Madrid','Barcelona','Valencia','Seville','Zaragoza','Málaga','Murcia','Palma','Las Palmas','Bilbao'] },
  { name: 'Portugal',       code: 'PT', dialCode: '+351', cities: ['Lisbon','Porto','Amadora','Braga','Coimbra','Funchal','Setúbal','Almada','Agualva-Cacém','Queluz'] },
  { name: 'Netherlands',    code: 'NL', dialCode: '+31',  cities: ['Amsterdam','Rotterdam','The Hague','Utrecht','Eindhoven','Groningen','Tilburg','Almere','Breda','Nijmegen'] },
  { name: 'Belgium',        code: 'BE', dialCode: '+32',  cities: ['Brussels','Antwerp','Ghent','Charleroi','Liège','Bruges','Namur','Leuven','Mons','Aalst'] },
  { name: 'Switzerland',    code: 'CH', dialCode: '+41',  cities: ['Zurich','Geneva','Basel','Lausanne','Bern','Winterthur','Lucerne','St. Gallen','Lugano','Biel'] },
  { name: 'Sweden',         code: 'SE', dialCode: '+46',  cities: ['Stockholm','Gothenburg','Malmö','Uppsala','Västerås','Örebro','Linköping','Helsingborg','Jönköping','Norrköping'] },
  { name: 'Norway',         code: 'NO', dialCode: '+47',  cities: ['Oslo','Bergen','Stavanger','Trondheim','Drammen','Fredrikstad','Kristiansand','Sandnes','Tromsø','Sarpsborg'] },
  { name: 'Denmark',        code: 'DK', dialCode: '+45',  cities: ['Copenhagen','Aarhus','Odense','Aalborg','Esbjerg','Randers','Kolding','Horsens','Vejle','Roskilde'] },
  { name: 'Finland',        code: 'FI', dialCode: '+358', cities: ['Helsinki','Espoo','Tampere','Vantaa','Oulu','Turku','Jyväskylä','Lahti','Kuopio','Pori'] },
  { name: 'Poland',         code: 'PL', dialCode: '+48',  cities: ['Warsaw','Kraków','Łódź','Wrocław','Poznań','Gdańsk','Szczecin','Bydgoszcz','Lublin','Katowice'] },
  { name: 'Ukraine',        code: 'UA', dialCode: '+380', cities: ['Kyiv','Kharkiv','Odesa','Dnipro','Donetsk','Zaporizhzhia','Lviv','Kryvyi Rih','Mykolaiv','Mariupol'] },
  { name: 'Romania',        code: 'RO', dialCode: '+40',  cities: ['Bucharest','Cluj-Napoca','Timișoara','Iași','Craiova','Brașov','Galați','Ploiești','Oradea','Brăila'] },
  { name: 'Czech Republic', code: 'CZ', dialCode: '+420', cities: ['Prague','Brno','Ostrava','Plzeň','Liberec','Olomouc','Ústí nad Labem','České Budějovice','Hradec Králové','Pardubice'] },
  { name: 'Hungary',        code: 'HU', dialCode: '+36',  cities: ['Budapest','Debrecen','Miskolc','Szeged','Pécs','Győr','Nyíregyháza','Kecskemét','Székesfehérvár','Szombathely'] },
  { name: 'Greece',         code: 'GR', dialCode: '+30',  cities: ['Athens','Thessaloniki','Patras','Piraeus','Larissa','Heraklion','Peristeri','Kallithea','Acharnes','Kalamaria'] },
  { name: 'New Zealand',    code: 'NZ', dialCode: '+64',  cities: ['Auckland','Wellington','Christchurch','Hamilton','Tauranga','Napier-Hastings','Dunedin','Palmerston North','Nelson','Rotorua'] },
  { name: 'Argentina',      code: 'AR', dialCode: '+54',  cities: ['Buenos Aires','Córdoba','Rosario','Mendoza','Tucumán','Mar del Plata','Salta','Santa Fe','San Juan','Corrientes'] },
  { name: 'Chile',          code: 'CL', dialCode: '+56',  cities: ['Santiago','Valparaíso','Concepción','Antofagasta','Viña del Mar','Temuco','Rancagua','Talca','Iquique','Puerto Montt'] },
  { name: 'Peru',           code: 'PE', dialCode: '+51',  cities: ['Lima','Arequipa','Trujillo','Chiclayo','Piura','Iquitos','Cusco','Chimbote','Pucallpa','Huancayo'] },
  { name: 'Venezuela',      code: 'VE', dialCode: '+58',  cities: ['Caracas','Maracaibo','Valencia','Barquisimeto','Maracay','Ciudad Guayana','Barcelona','Maturín','Cumana','Petare'] },
  { name: 'Cuba',           code: 'CU', dialCode: '+53',  cities: ['Havana','Santiago de Cuba','Camagüey','Holguín','Guantánamo','Santa Clara','Las Tunas','Bayamo','Cienfuegos','Pinar del Río'] },
  { name: 'Morocco',        code: 'MA', dialCode: '+212', cities: ['Casablanca','Rabat','Fes','Marrakech','Agadir','Tangier','Meknes','Oujda','Kenitra','Tetouan'] },
  { name: 'Algeria',        code: 'DZ', dialCode: '+213', cities: ['Algiers','Oran','Constantine','Batna','Djelfa','Sétif','Annaba','Sidi Bel Abbès','Biskra','Tébessa'] },
  { name: 'Tunisia',        code: 'TN', dialCode: '+216', cities: ['Tunis','Sfax','Sousse','Ettadhamen','Kairouan','Gabes','Biserta','Aryanah','Gafsa','El Mourouj'] },
  { name: 'Tanzania',       code: 'TZ', dialCode: '+255', cities: ['Dar es Salaam','Mwanza','Arusha','Dodoma','Mbeya','Morogoro','Tanga','Zanzibar City','Kigoma','Shinyanga'] },
  { name: 'Uganda',         code: 'UG', dialCode: '+256', cities: ['Kampala','Gulu','Lira','Mbarara','Jinja','Bwizibwera','Mukono','Kasese','Masaka','Entebbe'] },
  { name: 'Zimbabwe',       code: 'ZW', dialCode: '+263', cities: ['Harare','Bulawayo','Chitungwiza','Mutare','Gweru','Kwekwe','Kadoma','Masvingo','Chinhoyi','Norton'] },
  { name: 'Zambia',         code: 'ZM', dialCode: '+260', cities: ['Lusaka','Kitwe','Ndola','Kabwe','Chingola','Mufulira','Livingstone','Luanshya','Kasama','Chipata'] },
  { name: 'Afghanistan',    code: 'AF', dialCode: '+93',  cities: ['Kabul','Kandahar','Herat','Mazar-i-Sharif','Kunduz','Jalalabad','Ghazni','Balkh','Baghlan','Khost'] },
  { name: 'Kazakhstan',     code: 'KZ', dialCode: '+7',   cities: ['Almaty','Nur-Sultan','Shymkent','Karaganda','Aktobe','Taraz','Pavlodar','Ust-Kamenogorsk','Semey','Atyrau'] },
  { name: 'Uzbekistan',     code: 'UZ', dialCode: '+998', cities: ['Tashkent','Namangan','Samarkand','Andijan','Nukus','Qarshi','Bukhara','Fergana','Margilan','Navoiy'] },
  { name: 'Myanmar',        code: 'MM', dialCode: '+95',  cities: ['Yangon','Mandalay','Naypyidaw','Mawlamyine','Bago','Pathein','Monywa','Sittwe','Taunggyi','Meikhtila'] },
  { name: 'Cambodia',       code: 'KH', dialCode: '+855', cities: ['Phnom Penh','Siem Reap','Battambang','Sihanoukville','Poipet','Kampot','Kampong Cham','Pursat','Takeo','Kratie'] },
  { name: 'Laos',           code: 'LA', dialCode: '+856', cities: ['Vientiane','Savannakhet','Pakse','Luang Prabang','Xam Neua','Phonsavan','Luang Namtha','Muang Xay','Thakhek','Sainyabuli'] },
  { name: 'Mongolia',       code: 'MN', dialCode: '+976', cities: ['Ulaanbaatar','Erdenet','Darkhan','Choibalsan','Mörön','Bayankhongor','Ölgii','Khovd','Ulaangom','Arvaikheer'] },
  { name: 'Taiwan',         code: 'TW', dialCode: '+886', cities: ['Taipei','New Taipei','Kaohsiung','Taichung','Tainan','Keelung','Hsinchu','Chiayi','Changhua','Zhongli'] },
  { name: 'Hong Kong',      code: 'HK', dialCode: '+852', cities: ['Hong Kong','Kowloon','Tsuen Wan','Sha Tin','Tuen Mun','Yuen Long','Tai Po','Fanling','Sai Kung','Tung Chung'] },
  { name: 'Austria',        code: 'AT', dialCode: '+43',  cities: ['Vienna','Graz','Linz','Salzburg','Innsbruck','Klagenfurt','Villach','Wels','Sankt Pölten','Dornbirn'] },
  { name: 'Ireland',        code: 'IE', dialCode: '+353', cities: ['Dublin','Cork','Limerick','Galway','Waterford','Drogheda','Dundalk','Swords','Bray','Navan'] },
  { name: 'Scotland',       code: 'GB', dialCode: '+44',  cities: ['Glasgow','Edinburgh','Aberdeen','Dundee','Inverness','Perth','Stirling','Livingston','Kirkcaldy','Ayr'] },
  { name: 'Jordan',         code: 'JO', dialCode: '+962', cities: ['Amman','Zarqa','Irbid','Russeifa','Aqaba','Madaba','Al-Salt','Mafraq','Jerash','Karak'] },
  { name: 'Lebanon',        code: 'LB', dialCode: '+961', cities: ['Beirut','Tripoli','Sidon','Tyre','Jounieh','Zahle','Baalbek','Byblos','Nabatieh','Aley'] },
  { name: 'Kuwait',         code: 'KW', dialCode: '+965', cities: ['Kuwait City','Al Ahmadi','Hawalli','Al Farwaniyah','Mubarak Al-Kabeer','Al Jahra','Al Asimah','Salmiya','Sabah Al-Salem','Mangaf'] },
  { name: 'Qatar',          code: 'QA', dialCode: '+974', cities: ['Doha','Al Rayyan','Al Wakrah','Al Khor','Mesaieed','Al Shamal','Dukhan','Madinat ash Shamal','Lusail','Al Wukair'] },
  { name: 'Bahrain',        code: 'BH', dialCode: '+973', cities: ['Manama','Riffa','Muharraq','Hamad Town','Isa Town','Sitra','Budaiya','Jidhafs','A\'ali','Zallaq'] },
  { name: 'Oman',           code: 'OM', dialCode: '+968', cities: ['Muscat','Seeb','Salalah','Bawshar','Sohar','As Suwayq','Ibri','Saham','Barka','Rustaq'] },
  { name: 'Yemen',          code: 'YE', dialCode: '+967', cities: ['Sanaa','Aden','Taiz','Al Hudaydah','Ibb','Dhamar','Mukalla','Hajjah','Amran','Saywun'] },
  { name: 'Azerbaijan',     code: 'AZ', dialCode: '+994', cities: ['Baku','Ganja','Sumqayit','Lankaran','Mingachevir','Nakhchivan','Shirvan','Shaki','Yevlakh','Khankendi'] },
  { name: 'Georgia',        code: 'GE', dialCode: '+995', cities: ['Tbilisi','Kutaisi','Batumi','Rustavi','Zugdidi','Gori','Poti','Samtredia','Khashuri','Senaki'] },
  { name: 'Armenia',        code: 'AM', dialCode: '+374', cities: ['Yerevan','Gyumri','Vanadzor','Vagharshapat','Abovyan','Kapan','Hrazdan','Alaverdi','Charentsavan','Sevan'] },
  { name: 'Belarus',        code: 'BY', dialCode: '+375', cities: ['Minsk','Gomel','Mogilev','Vitebsk','Grodno','Brest','Babruysk','Baranavichy','Borysaw','Pinsk'] },
  { name: 'Slovakia',       code: 'SK', dialCode: '+421', cities: ['Bratislava','Košice','Prešov','Žilina','Nitra','Banská Bystrica','Trnava','Martin','Trenčín','Poprad'] },
  { name: 'Croatia',        code: 'HR', dialCode: '+385', cities: ['Zagreb','Split','Rijeka','Osijek','Zadar','Pula','Slavonski Brod','Karlovac','Varaždin','Šibenik'] },
  { name: 'Serbia',         code: 'RS', dialCode: '+381', cities: ['Belgrade','Novi Sad','Niš','Kragujevac','Subotica','Zrenjanin','Pančevo','Čačak','Novi Pazar','Kruševac'] },
  { name: 'Bulgaria',       code: 'BG', dialCode: '+359', cities: ['Sofia','Plovdiv','Varna','Burgas','Ruse','Stara Zagora','Pleven','Sliven','Dobrich','Shumen'] },
];

// ── Position by Department ─────────────────────────────────────────────────

export const POSITIONS_BY_DEPARTMENT: { [key: string]: string[] } = {
  'Engineering':       ['Software Engineer','Senior Software Engineer','Lead Engineer','Principal Engineer','Engineering Manager','DevOps Engineer','QA Engineer','Data Engineer','Frontend Developer','Backend Developer','Full Stack Developer','Architect'],
  'Human Resources':   ['HR Executive','HR Manager','Talent Acquisition Specialist','Recruiter','HR Business Partner','Compensation Analyst','Learning & Development Manager','HR Director','Payroll Manager','Employee Relations Manager'],
  'Finance':           ['Financial Analyst','Accountant','Senior Accountant','Finance Manager','CFO','Auditor','Tax Consultant','Accounts Payable','Accounts Receivable','Budget Analyst','Controller','Treasury Manager'],
  'Marketing':         ['Marketing Executive','Marketing Manager','Digital Marketing Specialist','SEO Specialist','Content Writer','Brand Manager','Marketing Director','Social Media Manager','Campaign Manager','Market Research Analyst'],
  'Sales':             ['Sales Executive','Sales Manager','Business Development Executive','Account Manager','Sales Director','Inside Sales Representative','Regional Sales Manager','Key Account Manager','Sales Analyst','VP of Sales'],
  'Operations':        ['Operations Executive','Operations Manager','Supply Chain Manager','Logistics Coordinator','Project Coordinator','Operations Director','Process Analyst','Procurement Manager','Facilities Manager','COO'],
  'Legal':             ['Legal Executive','Legal Manager','Corporate Lawyer','Compliance Officer','Legal Counsel','Contract Manager','Paralegal','General Counsel','Litigation Manager','Regulatory Affairs Manager'],
  'Design':            ['UI Designer','UX Designer','Graphic Designer','Visual Designer','Product Designer','Design Lead','Creative Director','Motion Designer','Interaction Designer','Design Manager'],
};

/**
 * Handles both Add and Edit employee forms.
 * Mode is determined by the presence of an :id route parameter.
 * - /employees/add       → create mode (blank form)
 * - /employees/edit/:id  → edit mode (pre-populated form)
 */
@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.css'
})
export class EmployeeFormComponent implements OnInit {

  form!: FormGroup;
  isEditMode: boolean = false;
  employeeId!: number;

  // Dropdown data
  departments        = DEPARTMENTS;
  countries          = COUNTRY_DATA;
  availableCities:   string[] = [];
  availablePositions:string[] = [];
  selectedDialCode:  string   = '';

  // Date dropdowns
  days:   number[] = Array.from({ length: 31 }, (_, i) => i + 1);
  months: { value: number; label: string }[] = [
    { value: 1,  label: 'January'   }, { value: 2,  label: 'February' },
    { value: 3,  label: 'March'     }, { value: 4,  label: 'April'    },
    { value: 5,  label: 'May'       }, { value: 6,  label: 'June'     },
    { value: 7,  label: 'July'      }, { value: 8,  label: 'August'   },
    { value: 9,  label: 'September' }, { value: 10, label: 'October'  },
    { value: 11, label: 'November'  }, { value: 12, label: 'December' },
  ];
  years: number[] = [];

  loadingData: boolean = false;
  submitting:  boolean = false;

  serverErrors: { [key: string]: string } = {};
  generalError: string = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService
  ) {
    // Build year range: 1980 to current year
    const currentYear = new Date().getFullYear();
    for (let y = currentYear; y >= 1980; y--) {
      this.years.push(y);
    }
  }

  ngOnInit(): void {
    this.buildForm();
    this.detectMode();
  }

  private buildForm(): void {
    this.form = this.fb.group({
      // Only letters, spaces and hyphens allowed for name fields
      firstName:  ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        Validators.pattern('^[a-zA-Z\\s\\-]+$')
      ]],
      lastName:   ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        Validators.pattern('^[a-zA-Z\\s\\-]+$')
      ]],
      email:      ['', [Validators.required, Validators.email]],
      dialCode:   [''],
      phone:      ['', [Validators.pattern('^[0-9]{7,15}$')]],
      department: ['', [Validators.required]],
      position:   ['', [Validators.required]],
      salary:     ['', [Validators.required, Validators.min(1000), Validators.max(10000000)]],

      // Separate day/month/year for join date
      joinDay:    [''],
      joinMonth:  [''],
      joinYear:   [''],

      status:     ['ACTIVE'],
      country:    [''],
      city:       [''],
    });
  }

  private detectMode(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.employeeId = +id;
      this.loadEmployee(this.employeeId);
    }
  }

  private loadEmployee(id: number): void {
    this.loadingData = true;
    this.employeeService.getById(id).subscribe({
      next: (emp) => {
        // Parse joinDate string back to day/month/year
        let joinDay = '', joinMonth = '', joinYear = '';
        if (emp.joinDate) {
          const parts = emp.joinDate.split('-');
          if (parts.length === 3) {
            joinYear  = parts[0];
            joinMonth = String(parseInt(parts[1], 10));
            joinDay   = String(parseInt(parts[2], 10));
          }
        }

        this.form.patchValue({
          firstName:  emp.firstName,
          lastName:   emp.lastName,
          email:      emp.email,
          phone:      emp.phone || '',
          department: emp.department,
          position:   emp.position,
          salary:     emp.salary,
          joinDay,
          joinMonth,
          joinYear,
          status:     emp.status || 'ACTIVE',
          country:    emp.country || '',
          city:       emp.city || '',
        });

        // Restore dependent dropdowns
        if (emp.department)  this.onDepartmentChange(emp.department);
        if (emp.country)     this.onCountryChange(emp.country);

        this.loadingData = false;
      },
      error: () => {
        this.generalError = 'Employee not found. Redirecting...';
        setTimeout(() => this.router.navigate(['/employees']), 2000);
      }
    });
  }

  // ── Dropdown change handlers ───────────────────────────────────────────────

  onDepartmentChange(dept: string): void {
    this.availablePositions = POSITIONS_BY_DEPARTMENT[dept] || [];
    // Reset position when department changes (only on user interaction, not patch)
    if (!this.isEditMode || this.form.get('department')?.dirty) {
      this.form.patchValue({ position: '' });
    }
  }

  onCountryChange(countryName: string): void {
    const found = COUNTRY_DATA.find(c => c.name === countryName);
    if (found) {
      this.availableCities  = found.cities;
      this.selectedDialCode = found.dialCode;
      this.form.patchValue({ dialCode: found.dialCode, city: '' });
    } else {
      this.availableCities  = [];
      this.selectedDialCode = '';
      this.form.patchValue({ dialCode: '', city: '' });
    }
  }

  // ── Form submission ────────────────────────────────────────────────────────

  onSubmit(): void {
    this.serverErrors = {};
    this.generalError = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.value;

    // Build ISO date string from separate day/month/year fields
    let joinDate: string | undefined;
    if (v.joinYear && v.joinMonth && v.joinDay) {
      const m = String(v.joinMonth).padStart(2, '0');
      const d = String(v.joinDay).padStart(2, '0');
      joinDate = `${v.joinYear}-${m}-${d}`;
    }

    const payload = {
      firstName:  v.firstName,
      lastName:   v.lastName,
      email:      v.email,
      phone:      v.phone ? `${v.dialCode}${v.phone}` : '',
      department: v.department,
      position:   v.position,
      salary:     v.salary,
      joinDate,
      status:     v.status,
      country:    v.country,
      city:       v.city,
    };

    this.submitting  = true;
    const successMsg = this.isEditMode ? 'updated' : 'created';

    const request = this.isEditMode
      ? this.employeeService.update(this.employeeId, payload as any)
      : this.employeeService.create(payload as any);

    request.subscribe({
      next: () => this.router.navigate(['/employees'], { queryParams: { msg: successMsg } }),
      error: (err) => {
        this.submitting = false;
        this.handleBackendError(err);
      }
    });
  }

  /**
   * Differentiates between field-level validation errors (object from @Valid)
   * and general errors (404, 409, 500) returned from the backend.
   */
  private handleBackendError(err: any): void {
    if (err && typeof err === 'object' && !err.message) {
      this.serverErrors = err;
    } else {
      this.generalError = err?.message || 'An error occurred. Please try again.';
    }
  }

  onCancel(): void {
    this.router.navigate(['/employees']);
  }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!(control?.invalid && control.touched) || !!this.serverErrors[field];
  }

  getError(field: string): string {
    if (this.serverErrors[field]) return this.serverErrors[field];

    const control = this.form.get(field);
    if (!control || !control.touched) return '';

    if (control.hasError('required'))  return `${this.toLabel(field)} is required`;
    if (control.hasError('email'))     return 'Enter a valid email address';
    if (control.hasError('pattern')) {
      if (field === 'firstName' || field === 'lastName')
        return 'Only letters, spaces and hyphens are allowed';
      if (field === 'phone')
        return 'Phone must contain 7-15 digits only';
    }
    if (control.hasError('min'))       return `Minimum value is ${control.getError('min').min}`;
    if (control.hasError('max'))       return `Maximum value is ${control.getError('max').max}`;
    if (control.hasError('minlength')) return `Minimum ${control.getError('minlength').requiredLength} characters required`;
    if (control.hasError('maxlength')) return `Maximum ${control.getError('maxlength').requiredLength} characters allowed`;

    return 'Invalid value';
  }

  private toLabel(field: string): string {
    return field.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
  }
}