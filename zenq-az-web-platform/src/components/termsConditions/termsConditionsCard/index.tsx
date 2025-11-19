import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import BottomNav from '../../bottom-navigation';

const termsConditionsData = [
  { id: 1, text: '1.1. Həmin Razılaşma https://zenq.az/ Servisin istifadə şərtlərini müəyyən edir.' },
  { id: 2, text: '1.2. Aşağıda göstərilən terminlər bu Razılaşmada tətbiq olunur:' },
  { id: 3, text: 'Servis: https://zenq.az/ ünvanında yerləşən internet resursu və onun xidmətləri.' },
  { id: 4, text: 'Administrasiya: “Zenq MMC” Şirkəti tərəfindən idarə olunan və Servisin hüquqlarına malik qurum.' },
  { id: 5, text: 'İstifadəçi: Servis xidmətlərindən istifadə edən, razılaşma şərtlərini qəbul etmiş şəxs.' },
  { id: 6, text: 'Şəxsi kabinet: İstifadəçinin Servisdəki fərdi mühiti və məlumatlar məcmusu.' },
  { id: 7, text: 'Şəxsi hesab: Servisdə ödəniş üçün istifadə olunan hesab.' },
  { id: 8, text: 'Spam: İcazəsiz və/və ya gözlənilməyən reklam xarakterli göndərmələr.' },
  { id: 9, text: '1.3. Servisin materiallarından və xidmətlərindən istifadə qüvvədə olan qanunvericilik və hazırkı Razılaşma ilə tənzimlənir.' },
  { id: 10, text: '1.4. Servis xidmətlərindən istifadə etmək, hazırkı Razılaşma şərtlərinin qəbul edildiyi anlamına gəlir.' },
  { id: 11, text: '1.5. Administrasiya istənilən vaxt birtərəfli qaydada Razılaşmanın şərtlərini dəyişmək hüququna malikdir.' },
  { id: 12, text: '1.6. İstifadəçi Razılaşma şərtləri ilə razılaşmadıqda Servisə girişdən imtina etməli və istifadəni dayandırmalıdır.' },
  { id: 13, text: '1.7. İstifadəçi öz parolunu gizli saxlamağa və şəxsi məlumatlarından yalnız özü istifadə etməyə məsuldur.' },
  { id: 14, text: '1.8. Administrasiya istifadəçi tərəfindən verilən məlumatların düzgünlüyünü yoxlamaq üçün xüsusi texniki vasitələrdən istifadə edə bilər.' },
  { id: 15, text: '1.9. Administrasiya İstifadəçinin Razılaşma şərtlərini pozması halında, xidmətlərə girişini dayandırmaq hüququna malikdir.' },
  { id: 16, text: '1.10. Servisdə qeydiyyat könüllüdür, lakin əlavə xidmətlərə daxil olmaq üçün zəruridir.' },
  { id: 17, text: '1.11. Servisdə yerləşdirilən materiallar reklamla müşayiət oluna bilər və Administrasiya bu reklamlarla bağlı məsuliyyət daşımır.' },
  { id: 18, text: '1.12. İstifadəçi başqa şəxsin qeydiyyat məlumatlarından istifadə etmək hüququna malik deyil.' },
  { id: 19, text: '1.13. Administrasiya İstifadəçinin hərəkətləri ilə bağlı heç bir zəmanət vermir və yalnız istifadəçinin öz məsuliyyəti daxilində fəaliyyət göstərir.' },
  { id: 20, text: '2.1 - 2.2 İstifadəçilər xüsusi formanı doldurduqdan sonra elan yerləşdirə bilərlər. Qanun pozuntularına və Servisin işinə maneə yarada biləcək hərəkətlər qadağandır.' },
  { id: 21, text: '2.3 - 2.5 Elanlarla bağlı sazişlər istifadəçilər arasında birbaşa bağlanır və Administrasiya bu prosesə qarışmır. İstifadəçi qanunlara və əxlaq normalarına uyğun olmayan məlumat yerləşdirməməlidir. Xarici resurslara istinadlar üçün Administrasiya məsuliyyət daşımır.' },
  { id: 22, text: '2.6 - 2.7 İstifadəçilər elanlarının istifadəsi ilə bağlı geniş hüquqları Administrasiyaya pulsuz verir. Üçüncü tərəf hüquqlarının pozulmasına görə Administrasiya məsuliyyət daşımır.' },
  { id: 23, text: '2.8 - 2.10 İstifadəçilər elanlarda tam və doğru məlumat təqdim etməlidir.Lazımi lisenziyalar və razılıqlar olmadan məlumat yerləşdirmək qadağandır.' },
  { id: 24, text: '2.11 - 2.13 Administrasiya əlavə məlumat və sənədlər tələb edə bilər və lazımi təsdiq olmadıqda elanların dərc olunmasını dayandıra bilər. İstifadəçilər yalnız qanuni şəkildə satılmasına icazə verilən elanlarını yerləşdirə bilər.' },
  { id: 25, text: '2.14 - 2.16 Elanlarda təsvirlər qanunlara və əxlaq normalarına uyğun olmalıdır. Qanun pozuntuları aşkar edildikdə, Administrasiya elanları düzəltmək və ya silmək hüququna malikdir.' },
  { id: 26, text: '2.17 - 2.19 Pullu xidmətlərdən istifadə, elanların bloklanmayacağına zəmanət vermir. Digər ticarət platformalarına və ya qadağan edilmiş məhsul və xidmətlərə yönləndirən məlumat yerləşdirmək qadağandır.' },
  { id: 27, text: '2.20 - 2.22 Avtomatik proqramlardan istifadə etmək və ya Servisin infrastrukturuna zərər vermək qadağandır. Yanlış, aldatıcı, qeyri-qanuni və ya əxlaq normalarına zidd məlumatların yerləşdirilməsi yolverilməzdir.' },
  { id: 28, text: '2.23 - 2.26 Qanun pozuntusuna səbəb ola biləcək hər hansı elan və ya müqavilə qadağandır. Administrasiya elanların nümayişini dayandırmaq, dəyişdirmək və ya uzatmaq hüququna malikdir.' },
  { id: 29, text: '3.1. İstifadəçilər Servisdə pullu xidmətləri sifariş edə bilərlər.' },
  { id: 30, text: '3.2. Pullu xidmətlərin növləri' },
  { id: 31, text: '3.2.1. Axtarışda irəli çək' },
  { id: 32, text: '3.2.2. VIP' },
  { id: 33, text: '3.2.3. Premium' },
  { id: 34, text: '3.2.4. Elan limiti' },
  { id: 35, text: '3.2.5. Təkrar elan' },
  { id: 36, text: '3.2.6. SMS PIN' },
  { id: 37, text: '3.2.7. Elanın bərpası' },
  { id: 38, text: '3.3. Xidmətlərə qiymətlər, həmçinin pullu xidmətlərin sifariş qaydası Servisin müvafiq səhifələrində göstərilmişdir.' },
  { id: 39, text: '3.4. Servisin xidmətlərini ödəmiş Servis İstifadəçisi vasitələrin qaytarılması xahişi ilə Administrasiyaya müraciət etmək hüququna malikdir. Pul vasitələrinin qaytarılmasında qaytarılma və ya imtina haqqında qərar birtərəfli qayda ilə Administrasiya tərəfindən qəbul edilir.' },
  { id: 40, text: '3.5. Administrasiya pul vasitələrinin İstifadəçiyə qaytarılmasında imtina etməkdə bu hallarda haqlıdır, əgər:' },
  { id: 41, text: '3.5.1. İstifadəçi hazırkı Razılaşmanın şərtlərini müntəzəm pozur.' },
  { id: 42, text: '3.5.2. Əgər xidmət aktivləşdirilmişdir, həmçinin hallarda, əgər elan moderasiyadan sonra silinmişdir.' },
  { id: 43, text: '3.5.3. Ödəmə sistemində hər hansı nasazlıqların yaranması halında. Servis İstifadəçilərin vasitəsilə Servis xidmətlərini ödəyən ödəmə sistemlərinin işinə görə məsuliyyət daşımır. Pul vasitələrinin bu halda qaytarılması haqqında məsələ fərdi qaydada həll edilir.' },
  { id: 44, text: '3.5.4. Digər hallarda Administrasiyanın qərarı üzrə.' },
  { id: 45, text: '3.5. Pul vəsaitlərin qaytarılma qaydası Administrasiya və İstifadəçi arasında hər konkret hal üçün müəyyən edilir.' },
  { id: 46, text: '3.6. Geri qaytarılmalı olan pul vəsaitləri 30 gün ərzində istifadəçinin hesabına köçürüləcək.' },
  { id: 47, text: '5.1. Administrasiya İstifadəçilərə onların tərəfindən göstərilmiş elektron poçt ünvanlarına və ya telefon nömrələrinə elektron məktubları və/və ya qısa xəbərləri (SMS mesajları) göndərmək hüququna malikdir. Servisin mesajları Servisdə dərc edilə bilər.' },
  { id: 48, text: '5.2. Əlavə olaraq İstifadəçi anlayır, qəbul edir və razılaşır ki, belə məktublarla və mesajlarla, lakin, məhdudlaşdırılmadan: başqa İstifadəçilərdən sazişin bağlanması üzrə təkliflər, təkliflər və başqa informasiya və/və ya reklam xarakterli mesajlar və başqa mesajlar ola bilər. İstifadəçi anlayır, qəbul edir və razılaşır ki, belə mesajlar və/və ya onların ayrı hissələri reklam xarakterinə malik ola bilər, həmçinin də özündə reklam, informasiya və başqa elanları saxlaya bilər.' },
  { id: 49, text: '5.3. Servisdə dərc edilmiş mesajlar onların dərc edildiyi anından İstifadəçiyə çatdırılmış hesab edilir.' },
  { id: 50, text: '5.4. Administrasiya başqa İstifadəçilər tərəfindən istifadəyə və/və ya Servisdə mesajların forma üzrə yerləşdirilmiş avtomatlaşdırılmış sistemlərlə (robotlarla) göndərilməsinə görə məsuliyyət daşımır.' },
  { id: 51, text: '5.5. Administrasiya başqa İstifadəçilər və/və ya robotları tərəfindən Servisin səhifələrində İstifadəçi tərəfindən yerləşdirilmiş telefon nömrələrindən və elektron ünvanlarından istifadəyə görə məsuliyyət daşımır.' },
  { id: 52, text: '5.6. İstifadəçi təsdiqləyir ki, Administrasiya İstifadəçilərə məktub və mesajları göndərmək məqsədləri üçün elektron poçt ünvanlarını və telefon nömrələrini üçüncü şəxslərə vermək hüququna malikdir.' },
  { id: 53, text: '5.7. İstifadəçinin Administrasiya və ya Servisin moderatorları ilə yazışması ünvanı Servisdə göstərilən elektron poçt qutusunun köməyi ilə həyata keçirilir.' },
  { id: 54, text: '5.8. İstifadəçiyə Servisdə moderatorların və Administrasiyanın hərəkətləri haqqında şərhlər, müzakirələr və başqa yazıları qoymaq qadağandır.' },
  { id: 55, text: '5.9. İstifadəçi müvafiq sorğunu göndərib öz telefon nömrəsinə və ya elektron ünvana mesajların alınmasından istənilən vaxt imtina edə bilər.' },
  { id: 56, text: '6.1. Administrasiya saytın yerləşdirildiyi domen adının, saytın özünün, mobil əlavələrin, həmçinin bütün Servis və Servisin bütün proqram təminatının xüsusi sahibkarıdır.' },
  { id: 57, text: '6.2. Proqram təminatının yükləməsi zamanı Administrasiya İstifadəçiyə proqram təminatından istifadə üçün, onun üçüncü şəxslərə verilməsi hüququ olmadan, şəxsi pulsuz adi lisenziyanı verir.' },
  { id: 58, text: '6.3. Servisin funksiyalarına əsasən belə lisenziya istisna olaraq İstifadəçiyə Servisin xidmətlərindən istifadə imkanının verilməsi və onlardan xeyirlərin alınması üçün nəzərdə tutulmuşdur.' },
  { id: 59, text: '6.4. Administrasiyanın (o cümlədən proqram təminatının) intellektual mülkiyyəti obyektlərinin surətini çıxarılması, dəyişdirilməsi, paylaşması, satılması (realizasiya edilməsi), mübadilə edilməsi və ya tamamilə və ya hər hansı hissəsinin icarəyə verilməsi, həmçinin də Administrasiyanın yazılı icazəsi olmadan proqram təminatının mənbə kodunun "sındırılması" və ya alınmasına cəhd edilməsi qadağan edilir.' },
  { id: 60, text: '7.1. Servisdə İstifadəçi tərəfindən göstərilmiş bütün informasiya (o cümlədən şəxsi məlumatlar), İstifadəçi tərəfindən onun elanının satılması (realizasiyası) üçün yerləşdirilir.' },
  { id: 61, text: '7.2. İstifadəçi özü haqqında bu və ya digər informasiyanı ancaq öz maraqlarında, o cümlədən İstifadəçi ilə əlaqənin qurulmasının sadələşdirilməsi və/və ya İstifadəçinin eyniləşdirməsi üçün yerləşdirir.' },
  { id: 62, text: '7.3. Özü haqqında informasiyanı yerləşdirərək, İstifadəçi anlayır və onunla razılaşır ki, belə informasiya Servisdə açıq girişdə yerləşdirilir, yəni tanış olma üçün istənilən müştəriyə və ya Servisin İstifadəçilərinə mümkündür.' },
  { id: 63, text: '7.4. İstifadəçi informasiyanın belə yerləşdirilməsi ilə bağlı bütün riskləri anlayır və özünə qəbul edir, o cümlədən, daxil etməklə, amma məhdudlaşdırılmadan: spam - mesajların göndərilməsi üçün siyahılara elektron poçt ünvanının düşməsi riski, elektron poçt ünvanının müxtəlif növ dələduzlara düşməsi riski, telefon nömrəsinin SMS-spamerlərə və/və ya SMS-dələduzlara düşməsi riski və informasiyanın belə yerləşdirilməsindən irəli gələn başqa risklər.' },
  { id: 64, text: '7.5. Servis elan barəsində sazişlərin təşkilatçısı, vasitəçisi, alıcısı və ya satıcısı deyildir.' },
  { id: 65, text: '7.6. Servis Servisin İstifadəçiləri tərəfindən sazişlərin bağlanmasına və icrasına (həyata keçirilməsinə), sazişlərin bağlanması nəticəsində vurulmuş ziyana, itmiş xeyirlərə, gəlirlərə, maliyyə zərərlərinə və ya vasitəli, faktiki, kənar və ya cərimə zərərlərinə, həmçinin hər hansı şəxsin qanunsuz əməlləri nəticəsində, görə məsuliyyət daşımır.' },
  { id: 66, text: '7.7. Servisin xidmətlərindən istifadə edib, İstifadəçi onunla öz razılığını təsdiqləyir ki, o Servisdən məsuliyyəti öz üzərinə götürərək istifadə edir, Servisdə yerləşdirilmiş elanların istifadəsi ilə bağlı bütün riskləri daşıyır.' },
  { id: 67, text: '7.8. Servis İstifadəçilərə realizasiyası (satışı) və/və ya əldə edilməsi qanunla, hazırkı Razılaşma ilə və Servisdən istifadənin başqa qaydaları ilə icazə verilmiş Mallar barəsində elanları yerləşdirmək imkanı verən alətdir.' },
  { id: 68, text: '7.9. Servis İstifadəçilər tərəfindən yerləşdirilmiş elanları həmişə yoxlamır, nəticədə, keyfiyyət, təhlükəsizlik, qanunilik və elanın onun təsvirinə uyğunluğu, həmçinin də satıcının elanı satmaq və alıcısının əldə etmək imkanı Xidmətin kontrolundan kənardadır.' },
  { id: 69, text: '7.10. Servis İstifadəçilər tərəfindən elanlarda yerləşdirilən informasiyanın etibarlılığına nəzarət edə bilmir.' },
  { id: 70, text: '7.11. Servis, onun Administrasiyası, rəhbərlik və əməkdaşlar, Servisdə yerləşdirilmiş elanların məzmununa, həmçinin onların etibarlılığına görə heç bir məsuliyyət daşımırlar.' },
  { id: 71, text: '7.12. Administrasiya, onun rəhbərliyi və əməkdaşlar, istənilən xəbərlərin (o cümlədən, İstifadəçilər tərəfindən poçt qutusuna və/və ya mobil telefona alınan), məzmununa görə, həmçinin də İstifadəçilərin əlaqə məlumatlarının başqa istifadəsinə görə, heç bir məsuliyyət daşımırlar.' },
  { id: 72, text: '7.13. İstifadəçi anlayır ki, Servisdə elanın yerləşdirilməsi faktı onun zəmanəti deyil ki, hər hansı elan təklifi, satılması və/və ya əldə edilməsi həqiqidir və qanunidir. Sazişin həyata keçirilməsi haqqında qərarı İstifadəçi sərbəst olaraq qəbul edir.' },
  { id: 73, text: '7.14. Qanunvericiliklə icazə verilmiş dərəcədə, Servisin istənilən iddialar üzrə ümumi məsuliyyəti İstifadəçi tərəfindən Servisin xidmətlərindən istifadəsinə görə və ya (Servisin mülahizəsinə görə) bu xidmətlərin İstifadəçiyə təkrar verilməsi ilə ödənmiş məbləğ ilə məhdudlaşdırılır.' },
  { id: 74, text: '7.15. İstifadəçi razılaşır ki, İstifadəçinin və başqa İstifadəçilərin və/və ya Servisin müştəriləri arasındakı bütün mübahisələr (o cümlədən sazişlərin həyata keçirilməsi nəticəsində) İstifadəçi Administrasiyanı cəlb etmədən sərbəst həll edir.' },
  { id: 75, text: '7.16. Administrasiya Servisin xidmətlərinə üçüncü şəxslərin Administrasiyanın razılığı (icazəsi) və/və ya məlumatı olmadan həyata keçirilmiş istənilən girişinə və/və ya İstifadəçilər haqqında istənilən informasiyaya görə (o cümlədən şəxsi məlumatlar), məsuliyyət daşımır.' },
  { id: 76, text: '7.17. İstifadəçi onunla razıdır ki, Administrasiya İstifadəçi qarşısında Servisin istənilən məzmunu ilə bağlı və/və ya İstifadəçi tərəfindən həyata keçirilmiş sazişlər nəticəsində istənilən mümkün və ya yaranmış itkilərlə və ya zərərlərlə əlaqədar, müəllif hüquqlarının qeydiyyatı ilə və belə qeydiyyat haqqında məlumatlarla, Servisdə mümkün olan mallarla və ya xidmətlərlə və ya İstifadəçinin Servisdə yerləşdirilmiş informasiyadan istifadə edərək daxil olduğu başqa əlaqələri ilə, məsuliyyət daşımır və birbaşa və ya dolayı öhdəliklərə malik deyildir.' },
  { id: 77, text: '7.18. Administrasiya Servisə ötürülə bilən və ya Servis vasitəsilə üçüncü şəxslər tərəfindən çatdırıla bilən istənilən proqram nasazlıqları, sınıqlar və başqa texniki və proqram nasazlıqlarına görə, həmçinin səhvlərə, proqram viruslarına, və s. görə məsuliyyət daşımır.' },
  { id: 78, text: '7.19. İstifadəçi yalnız qüvvədə olan qanunvericiliyə və hazırkı Razılaşmaya uyğun olaraq hərəkət etməyi, həmçinin qanunvericiliyə uyğun olaraq Servisdə və Servisin xidmətlərindən istifadə vaxtı şəxsi hərəkətlərinə və fəaliyyətsizliyinə görə tam məsuliyyət daşımağı öhdəsinə götürür.' },
  { id: 79, text: '7.20. Servisin İstifadəçisinin başqa İstifadəçisi tərəfindən hüquqlarının pozulduğu halda (intellektual mülkiyyət obyektinin qanunsuz istifadəsi və sair), İstifadəçi, kimin ki hüquqlar pozulmuşdur, müvafiq şikayət ilə Administrasiyaya və ya moderatorlara müraciət edə bilər. Administrasiya şikayətə baxmağı və, onun əsaslı olduğu halda, İstifadəçinin hüquqlarının pozulmasının dayandırılması tədbirlər görməyi öhdəsinə götürür.' },
  { id: 80, text: '8.1. Hazırkı razılaşma İstifadəçi tərəfindən Servisin xidmətlərindən istifadəsinin başlanğıcı anından qüvvəyə minir, Servisdə İstifadəçinin qeydiyyatı və ya elanın yerləşdirilməsi faktından asılı olmayaraq, və müddətsiz qüvvədədir.' },
  { id: 81, text: '8.2. İstifadəçi istənilən vaxt özünün Servisin xidmətlərindən istifadə hüququnu dayandırmaq hüququna malikdir. Bundan sonra İstifadəçi yeni Elanları yerləşdirmək hüququna malik deyildir.' },
  { id: 82, text: '8.3. Servis şəxsi mülahizə üzrə İstifadəçinin girişini dayandırmaq hüququna malikdir. Xidmətlərə girişi dayandırılan və ya məlumatları həqiqi olmayan İstifadəçi Administrasiyanın xüsusi icazəsi olmadan təkrar qeydiyyatdan keçmək hüquqlarına malik deyil, həmçinin belə İstifadəçi Servisə giriş üçün başqa İstifadəçinin qeydiyyat məlumatlarından istifadə etmək hüquqlarına malik deyildir.' },
  { id: 83, text: '9.1. Mübahisələrin yarandığı halda hazırkı Razılaşmanın tərəfləri onları danışıqlar yolu ilə həll etməyi öhdəsinə götürürlər. Hazırkı Razılaşmanın və Servis xidmətlərinin verilməsinin icrası zamanı yaranan mübahisələr qüvvədə olan qanunvericiliyə uyğun olaraq həll edilməlidir.' },
  { id: 84, text: '9.2. Bütün mübahisələrə dair Azərbaycan Respublikasının qanunvericiliyi tətbiq edilir.' },
  { id: 85, text: '9.3. Servis birtərəfli qaydada və İstifadəçilərə bildirmədən hazırkı Razılaşmanı dəyişdirmək hüququna malikdir. Razılaşmanın yeni redaksiyası Servisdə dərc edilməsi tarixindən qüvvəyə minir.' },
  { id: 86, text: '9.4. Razılaşmada heç nə İstifadəçi və Administrasiya arasında agent münasibətlərinin, Yoldaşlığın münasibətlərinin, birgə fəaliyyət üzrə münasibətlər, şəxsi işəgötürmənin münasibətlərinin, və ya Razılaşma ilə birbaşa nəzərdə tutulmamış hər hansı bir başqa münasibətlərin müəyyən edilməsi kimi anlaşıla və izah edilə bilməz.' },
  { id: 87, text: '9.5. Məhkəmə tərəfindən Razılaşmanın hər hansı müddəasının etibarsız və ya məcburi icraya aid olmayan kimi tanınması Razılaşmanın başqa müddəalarının etibarsız olması ilə nəticələnmir.' },
  { id: 88, text: '9.6. Razılaşmanın müddəalarının İstifadəçilərindən hər hansı biri tərəfindən pozulması halında Administrasiya tərəfindən fəaliyyətsizlik daha sonra Administrasiyanı öz maraqlarının və hüquqlarının müdafiəsinə uyğun olan hərəkətləri təşəbbüs etmək hüququndan məhrum etmir.' },
  { id: 89, text: '9.7. Hazırkı Razılaşma ilə nəzərdə tutulmamış bütün başqa şərtlər və şəraitlər, ayrı fərdi qaydada tənzimlənir.' },
  { id: 90, text: 'İstifadəçi təsdiqləyir ki, hazırkı Razılaşmanın bütün bəndləri ilə tanış edilmişdir və onları sözsüz tam həcmdə qəbul edir.' }
]

const TermsConditionsCard: React.FC = () => {

  const {t} = useTranslation();

  return (
    <div className="w-full center-col">
      <div className="w-full bg-white center">
        <div className="w-[90%] p-4 center-col lg:w-[1024px]">
          <Link to={"/"} className="font-poppins font-bold text-3xl text-primary">ZENG.AZ</Link>
          <h1 className="font-poppins font-bold text-xl text-brand-black">{t("termsConditionsHeader")}</h1>
        </div>
      </div>
      <div className="w-[90%] p-4 start-col gap-y-4 lg:w-[1024px]">
        {termsConditionsData.map((term) => (
          <p key={term.id} className="font-poppins font-regular text-brand-black text-lg">
            {t(`${"rule" + term.id}`)}
          </p>
        ))}
      </div>
      <BottomNav/>
    </div>
  );
};

export default TermsConditionsCard;
