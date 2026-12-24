# Öğrenci CRM kurulumu

CRM, Supabase yapılandırılmadan açılmaz. Tarayıcıda yalnızca Supabase'in **publishable/anon** anahtarı kullanılır; service-role anahtarını asla buraya koymayın.

1. Supabase'de proje oluşturun. **Authentication → Users** alanında yalnızca kendinize ait e-posta/şifre kullanıcısını oluşturun. **Authentication → Providers → Email** içinde halka açık kayıtları kapatın.
2. Supabase **SQL Editor** içinde `supabase/student_crm.sql` dosyasını çalıştırın.
3. Kullanıcınızın UUID'sini Authentication → Users'dan alın ve SQL Editor'da şu sorguyu çalıştırın:
   ```sql
   insert into public.crm_owners (user_id) values ('KENDI_AUTH_USER_UUID');
   ```
   Başka bir hesabın yetkisini kaldırmak için `crm_owners` tablosundan o kullanıcıyı silin.
4. `.env.example` dosyasını `.env.local` olarak kopyalayıp projenizin **Project URL** ve **publishable/anon** anahtarını girin. Vercel kullanıyorsanız aynı `VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY` değişkenlerini proje ortam değişkenlerine ekleyin.
5. Geliştirme sunucusunu yeniden başlatın ve `/#/aday-crm` adresinde kendi hesabınızla giriş yapın.

Öğrenci ve not kayıtları Supabase'de saklanır. Satır düzeyi güvenlik (RLS), yalnızca `crm_owners` tablosunda tanımlı hesaba okuma/yazma izni verir. Eski tarayıcı `localStorage` CRM kayıtları otomatik olarak yeni veritabanına taşınmaz veya silinmez.

## Mevcut kurulumda yeni CRM bölümlerini açma

### Öğrenci ve Aile İlk Görüşme Dosyası

`supabase/create_crm_initial_interviews.sql` dosyası **eklemeli bir migration önerisidir**. Önce inceleyin, sonra uygulamanın bağlı olduğu Supabase projesinde SQL Editor'da postgres rolüyle çalıştırın. Bu adım burada otomatik olarak yapılmamıştır. Migration mevcut öğrenci kayıtlarını silmez; öğrenci başına tek görüşme kaydı ve beklenen sürüme göre çakışma kontrolü ekler. Migration çalıştırılmadan sekme yükleme/kaydetme işlemi yapamaz; herkese açık veya tarayıcı içi depolamaya geçmez.

Mevcut CRM'de `crm_owners` dışındaki koç/kurum bazlı yetkiler ve öğrenci üyelikleri tanımlı değildir. Bu nedenle ilk görüşme dosyasına **yalnızca mevcut CRM yetkilileri** erişebilir; CRM yetkilileri kurumun bütün öğrenci dosyalarını açabilir. Koç bazında sınırlandırma gerekliyse önce ayrıca kurum/öğrenci atama modeli kurulmalıdır. Tabloya doğrudan istemci erişimi verilmez; yalnızca yetki ve öğrenci varlığı doğrulayan RPC üzerinden okunur/yazılır. Aile veya öğrenci portalı bu veriyi okuyamaz.

Ders/yoklama ve ücret/tahsilat tablolarını eklemek için **güncel** `supabase/student_crm.sql` dosyasının tamamını Supabase SQL Editor'da **postgres** rolüyle yeniden çalıştırın. Dosya mevcut tabloları ve kayıtları silmez; eksik tabloları, izinleri ve politikaları ekler. Bu adım yapılmadan yeni sekmeler kayıt yükleyemez veya kaydedemez. `crm_owners` için kendi UUID kaydınızı tekrar eklemeniz gerekmez.

**Yalnızca ücret ve tahsilat çalışmıyorsa:** Uygulamanın bağlı olduğu `oxxnytxzpxkujnmnqtrv.supabase.co` projesinde Supabase **SQL Editor → New query** açın; `supabase/create_crm_finance.sql` dosyasının içeriğini yapıştırıp **Run** düğmesine basın. Bu işlem PowerShell'de yapılmaz. İki tabloyu, erişim izinlerini ve CRM sahibi politikalarını ekler; mevcut öğrenci ve finans kayıtlarını silmez. Ardından CRM'de öğrenci dosyasının **Ücretlendirme & Tahsilat** sekmesini yenileyip kayıtları tekrar deneyin. Kurulumdan önce gönderilip hata almış ücret/tahsilat formları kaydedilmemiştir; bu kayıtları yeniden girmeniz gerekir. Canlı dağıtım başka bir Supabase projesini kullanıyorsa aynı SQL'i o projenin SQL Editor'ında da çalıştırın.

Takvimden çoklu ders günü ve ders saatlerini kullanmak için de dosyanın **en güncel hâlini** tekrar çalıştırın: mevcut `crm_student_lessons` tablosuna `lesson_time` alanını ekler, eski derslere varsayılan 10:00 saatini verir. Derslerin günlerini ve diğer verileri silmez.

**DATA → Hizmetler** sayfasını kullanmak için güncel SQL dosyasını tekrar çalıştırın. `crm_services` tablosu ve yalnızca CRM sahibine erişim veren RLS politikası eklenir; mevcut öğrenci ve ders kayıtları silinmez.

Öğrencinin **Yönelim Testi** sekmesindeki 60 soruluk testin cevaplarını ve raporlarını Supabase'e kaydetmek için `supabase/create_crm_career_tests.sql` dosyasını SQL Editor'da **postgres** rolüyle çalıştırın (veya güncel `supabase/student_crm.sql` dosyasının tamamını yeniden çalıştırın). Mevcut öğrenci kayıtları silinmez; sonuçlar sadece CRM sahibi tarafından okunabilir.

Öğrenci kartındaki **Yönelim Testi → Testi Başlat** ayrı bir sayfa açar. Bu sayfa da yalnızca CRM yetkilisinin oturumunda çalışır; öğrenciye gönderilebilecek herkese açık bir bağlantı değildir. Testin sonunda sonuç öğrenci ID'siyle `crm_career_tests` tablosuna kaydedilirse “Test bitti” görünür. Admin aynı öğrencinin Yönelim Testi sekmesine yeniden girdiğinde rapor geçmişten yüklenir; kaydetme hatasında test sayfasından ayrılmadan tekrar deneyin.

BNO ana sayfasındaki herkese açık testin tamamlanan raporlarını CRM'de **BNO Test Raporları** altında görmek için `supabase/create_crm_public_career_tests.sql` dosyasını aynı projede SQL Editor'da **postgres** rolüyle çalıştırın. Ziyaretçiler yalnızca sonuç gönderebilir; isim, iletişim ve rapor verilerini yalnızca CRM sahibi okuyabilir. Yazdırma/PDF doğrudan tarayıcıda çalışır; e-posta düğmesi bilgisayarınızın e-posta uygulamasında rapor metniyle bir taslak açar, otomatik e-posta göndermez.

Öğrenci kaydında sınıf seçimi ve kişisel **Kariyer Gelişim Programı** takip sayfası için `supabase/create_crm_student_roadmaps.sql` dosyasını da aynı projede SQL Editor'da **postgres** rolüyle çalıştırın (alternatif: güncel `supabase/student_crm.sql` dosyasını yeniden çalıştırın). CRM'de öğrenci kaydedildikten sonra öğrenci kartındaki **Kariyer Gelişim Takibi** bağlantısı o öğrenciye ait özel sayfayı açar. Eski kayıtlarda sınıf boşsa önce öğrencinin bilgilerini düzenleyip 8–12. sınıf arasından sınıf seçin. Takip sayfasına yalnızca yetkili CRM hesabı erişebilir.
