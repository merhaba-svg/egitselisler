
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { posts } from './Blog';

const BlogPostDetail: React.FC = () => {
  const { id } = useParams();
  const post = (posts || []).find(p => p.id === id);

  if (!post) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-2xl font-bold">Yazı Bulunamadı</h2>
        <Link to="/blog" className="text-purple-600 mt-4 inline-block">Blog'a Dön</Link>
      </div>
    );
  }

  // Makale içeriği - Dinamik içerik haritası
  const contentMap: Record<string, React.ReactElement> = {
    'hizli-okuma-ve-anlama-teknikleri-fixoku': (
      <div className="space-y-12 text-slate-800">
        <p className="text-xl md:text-2xl text-slate-700 leading-relaxed font-light italic border-l-4 border-[#F15A24] pl-6 bg-orange-50/40 py-4 rounded-r-2xl">
          "Hızlı okumak kelimeleri aceleyle geçmek değil; zihnin doğal kavrama potansiyelini serbest bırakıp metinle kesintisiz bir odak bağı kurmaktır."
        </p>

        <p className="text-slate-700 leading-relaxed text-lg">
          Günümüz eğitim ve sınav ekosisteminde başarı, sadece bilginin ezberlenmesine değil; bilginin <strong>ne kadar hızlı çözümlendiği, ilişkilendirildiği ve hatasız yorumlandığına</strong> dayanıyor. Özellikle LGS ve YKS gibi yeni nesil sorulardan oluşan sınavlarda öğrencilerin en büyük şikayeti <em>"Soruları yetiştiremedim"</em> veya <em>"Paragrafın sonuna geldiğimde başını unuttum"</em> oluyor. 
        </p>

        <p className="text-slate-700 leading-relaxed text-lg">
          Eğitsel İşler Akademisi bünyesinde uyguladığımız <strong>Fixoku Hızlı Okuma ve Anlama Metodolojisi</strong> (fixoku.com.tr), bu sorunun kaynağına inerek geleneksel okuma alışkanlıklarını bilimsel egzersizlerle yeniden programlıyor.
        </p>

        {/* 1. Efsane vs Gerçek */}
        <section className="space-y-6">
          <h3 className="text-2xl font-black text-slate-950 uppercase tracking-tight flex items-center gap-3">
            <span className="w-9 h-9 bg-[#F15A24] text-white rounded-xl flex items-center justify-center font-black text-sm">01</span>
            Hızlı Okuma Hakkındaki Büyük Yanılgı: "Hızlı Okursam Anlayamam"
          </h3>
          <p className="text-slate-700 leading-relaxed">
            Pek çok öğrenci ve veli, okuma hızı arttıkça kavrama oranının düşeceğine inanır. Oysa nörolojik araştırmalar tam tersini gösterir:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <h4 className="text-red-600 font-bold text-sm uppercase tracking-wider mb-2">Yavaş Okumanın Tehlikesi</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                İnsan beyni dakikada <strong>600–800 kelimeyi</strong> işleyebilecek biyolojik kapasiteye sahiptir. Oysa kelime kelime heceleyen ortalama bir öğrenci dakikada yalnızca <strong>120–180 kelime</strong> okur. Aradaki devasa hız farkında beyin boşluk bulur, hayallere dalar ve dikkati dağılır.
              </p>
            </div>
            <div className="bg-orange-50/80 p-6 rounded-2xl border border-orange-200">
              <h4 className="text-[#F15A24] font-bold text-sm uppercase tracking-wider mb-2">Fixoku İle Aktif Odaklanma</h4>
              <p className="text-slate-700 text-sm leading-relaxed">
                Okuma hızı dakikada <strong>400–600 kelimeye</strong> ve blok görmeye taşındığında, bilgi akışı beynin çalışma temposuna yetişir. Zihnin dikkati başka yöne kayamaz; böylece kavrama, hafıza ve odaklanma zirveye çıkar.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Fixoku Metodolojisinin 4 Direği */}
        <section className="space-y-6">
          <h3 className="text-2xl font-black text-slate-950 uppercase tracking-tight flex items-center gap-3">
            <span className="w-9 h-9 bg-[#F15A24] text-white rounded-xl flex items-center justify-center font-black text-sm">02</span>
            Fixoku Sisteminin 4 Temel Prensibi
          </h3>
          <p className="text-slate-700 leading-relaxed">
            Fixoku, klasik bir taktikler bütünü değil; göz kasları, optik algı ve beynin görsel korteksi arasındaki koordinasyonu güçlendiren sistematik bir antrenman programıdır.
          </p>

          <div className="space-y-4 pt-2">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-orange-300 transition-colors">
              <h4 className="text-lg font-bold text-slate-900 mb-2 text-[#F15A24]">A. Aktif Görme Alanının Genişletilmesi (Periferik Görme)</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Göz kası egzersizleri ile gözün tek bir sabitlemede gördüğü alan genişletilir. Öğrenci tek tek kelimelere takılmak yerine, 2-3 veya 4 kelimelik anlam bloklarını tek bir bakışta fotoğraf gibi algılamayı öğrenir.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-orange-300 transition-colors">
              <h4 className="text-lg font-bold text-slate-900 mb-2 text-[#F15A24]">B. İç Seslendirmeyi (Subvocalization) Minimuma İndirme</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Okuma yaparken kelimeleri gırtlakta veya zihinde fısıldama alışkanlığı, hızı konuşma hızına (en fazla 200 k/dk) sınırlar. Fixoku egzersizleri, kelimelerin doğrudan birer kavram ve görsel sembol olarak algılanmasını sağlar.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-orange-300 transition-colors">
              <h4 className="text-lg font-bold text-slate-900 mb-2 text-[#F15A24]">C. Geri Dönüşlerin (Regresyon) Engellenmesi</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Öğrencilerin okuma süresinin yaklaşık %30'u, anlaşılamama endişesiyle önceki satırlara yapılan gereksiz geri sıçramalarla kaybolur. Ritmik göz takip yazılımı ile geri dönüş refleksi ortadan kaldırılır.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-orange-300 transition-colors">
              <h4 className="text-lg font-bold text-slate-900 mb-2 text-[#F15A24]">D. Sentezleme & Bütünsel Kavrama</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Metnin anahtar kavramlarını, bağlaçlarını ve ana fikrini ilk bakışta ayrıştırarak bütünü haritalama yetkinliği kazandırılır.
              </p>
            </div>
          </div>
        </section>

        {/* 3. LGS & YKS Sınavlarında Zaman Yönetimi */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white p-8 sm:p-12 rounded-[3rem] shadow-xl relative overflow-hidden my-12">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/15 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <span className="text-[#F15A24] font-black text-xs uppercase tracking-[0.3em] block mb-4">Sınav Stratejisi</span>
          <h3 className="text-2xl sm:text-3xl font-black text-white mb-6 leading-tight">
            Sınavda 20–30 Dakika Fazladan Süre Kazanmak Neyi Değiştirir?
          </h3>
          <p className="text-slate-300 leading-relaxed text-base mb-6">
            LGS Türkçe veya YKS TYT Türkçe testlerinde 40 soruluk paragraf bloklarını çözerken Fixoku metodunu uygulayan bir öğrenci:
          </p>
          <ul className="space-y-3 text-slate-200 text-sm font-medium">
            <li className="flex items-start gap-3">
              <span className="text-orange-400 font-bold">✓</span>
              <span>Paragraf sorularını ikinci kez okuma ihtiyacı duymaz; ilk okuyuşta doğru seçeneğe ulaşır.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-400 font-bold">✓</span>
              <span>Türkçe bölümünü 15-20 dakika daha erken bitirerek matematik ve fen sorularına ferah bir zihinle zaman ayırır.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-400 font-bold">✓</span>
              <span>Sınav sonundaki süre baskısı ve panik hissini ortadan kaldırarak kaygı kaynaklı dikkat hatalarını sıfırlar.</span>
            </li>
          </ul>
        </div>

        {/* 4. Fixoku Hibrit Modeli */}
        <section className="space-y-6">
          <h3 className="text-2xl font-black text-slate-950 uppercase tracking-tight flex items-center gap-3">
            <span className="w-9 h-9 bg-[#F15A24] text-white rounded-xl flex items-center justify-center font-black text-sm">03</span>
            Hibrit Model: Basılı Kitap + Akıllı Dijital Takip Sistemi
          </h3>
          <p className="text-slate-700 leading-relaxed">
            Fixoku'yu diğer okuma programlarından ayıran en önemli özellik; yalnızca ekrandan değil, <strong>fiziksel çalışma kitabı</strong> ve <strong>kişiselleştirilmiş dijital egzersiz yazılımını</strong> harmanlayan hibrit yapısıdır.
          </p>
          <p className="text-slate-700 leading-relaxed">
            Her hafta yapılan periyodik hız ve anlama testleri ile öğrencinin dakikadaki kelime artışı, kavrama yüzdesi ve odaklanma süresi şeffaf grafiklerle veliye raporlanır.
          </p>
        </section>

        {/* CTA Callout */}
        <div className="bg-orange-50 border border-orange-200 p-8 sm:p-10 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-6 my-12">
          <div className="space-y-2 text-center md:text-left">
            <h4 className="text-xl font-extrabold text-slate-950">Öğrencinizin Okuma Hızını Ölçtünüz mü?</h4>
            <p className="text-sm text-slate-600">
              Eğitsel İşler Akademisi & Fixoku iş birliği ile ücretsiz seviye tespiti yapabilir, öğrencinize özel yol haritasını hemen oluşturabilirsiniz.
            </p>
          </div>
          <Link 
            to="/programlar/ogrenci/fixoku"
            className="px-8 py-4 rounded-xl bg-[#F15A24] hover:bg-[#d94816] text-white font-black text-sm uppercase tracking-wider transition-all shadow-md hover:shadow-lg whitespace-nowrap inline-flex items-center gap-2"
          >
            <span>Fixoku Programını İncele</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>

      </div>
    ),
    'ogrenci-vize-basvurusu-dikkat-edilmesi-gerekenler': (
      <div className="space-y-10">
        <p className="text-xl text-slate-600 leading-relaxed font-light italic border-l-4 border-emerald-500 pl-6">
          "Yurt dışında eğitim almak, öğrenciler için akademik ve kişisel gelişim açısından önemli bir adımdır. Ancak bu sürecin en kritik aşaması vize başvurusudur."
        </p>
        <p className="text-slate-700 leading-relaxed text-lg">
          Doğru planlanmayan veya eksik hazırlanan başvurular, eğitim hedeflerinin ertelenmesine ya da tamamen iptal edilmesine neden olabilir. Bu nedenle öğrenci vizesi alırken dikkat edilmesi gereken bazı temel noktalar bulunmaktadır.
        </p>
        
        <section className="space-y-6">
          <h3 className="text-2xl font-black text-emerald-800 uppercase tracking-tight">1. Doğru Vize Türünün Belirlenmesi</h3>
          <p className="text-slate-700 leading-relaxed">
            Her ülkenin öğrenci vizeleri için uyguladığı kurallar ve vize kategorileri farklıdır. Dil okulu, üniversite, yüksek lisans veya sertifika programları için başvurulan vize türleri aynı değildir. Yanlış vize türüyle yapılan başvurular çoğu zaman olumsuz sonuçlanmaktadır.
          </p>
        </section>

        <section className="space-y-6">
          <h3 className="text-2xl font-black text-emerald-800 uppercase tracking-tight">2. Eğitim Planının Tutarlılığı</h3>
          <p className="text-slate-700 leading-relaxed">
            Vize değerlendirme sürecinde eğitim planının tutarlı olması büyük önem taşır. Seçilen eğitimin öğrencinin geçmişi ve gelecekteki hedefleriyle uyumlu olması beklenir. Daha önce alınan eğitim, mevcut akademik durum ve seçilen program arasında mantıklı bir bağ bulunması vize başvurusunu güçlendirir.
          </p>
        </section>

        <div className="bg-emerald-50 p-8 rounded-[2.5rem] border border-emerald-100 shadow-inner my-12">
          <h4 className="font-black text-emerald-950 uppercase tracking-widest text-sm mb-4">Finansal Yeterlilik ve Belgeler</h4>
          <p className="text-slate-700 leading-relaxed text-sm italic">
            Eğitim ve yaşam masraflarının karşılanabileceğini gösteren maddi yeterlilik açık ve net şekilde sunulmalıdır. Banka hesap dökümlerinin düzenli olması, ani ve açıklaması olmayan para girişlerinden kaçınılması önemlidir.
          </p>
        </div>

        <section className="space-y-6">
          <h3 className="text-2xl font-black text-emerald-800 uppercase tracking-tight">3. Niyet Mektubu (Statement of Purpose)</h3>
          <p className="text-slate-700 leading-relaxed">
            Niyet mektubu, başvurunun en önemli belgelerinden biridir. Neden bu ülkenin ve bu eğitim programının seçildiği, eğitimin kariyer hedefleriyle ilişkisi ve eğitim sonrası planlar gerçekçi ve anlaşılır bir dille ifade edilmelidir.
          </p>
        </section>

        <section className="space-y-6">
          <h3 className="text-2xl font-black text-emerald-800 uppercase tracking-tight">4. Geri Dönüş Niyetinin Kanıtlanması</h3>
          <p className="text-slate-700 leading-relaxed">
            Öğrenci vizeleri, göçmenlik amacı taşımayan vize türleridir. Bu nedenle eğitim sonrası Türkiye’ye dönüş niyetinin açıkça belirtilmesi ve aile bağları gibi unsurların vurgulanması, başvurunun güvenilirliğini artırır.
          </p>
        </section>

        <div className="bg-emerald-900 text-white p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden my-20">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
          <h4 className="text-emerald-400 font-black text-xs uppercase tracking-[0.4em] mb-6">Eğitsel İşler Akademisi ile Güvendesiniz</h4>
          <p className="text-lg font-light leading-relaxed text-emerald-50 italic">
            "Süreçleri güvenli ve başarılı bir şekilde ilerletmek için Eğitsel İşler Akademisi'nin profesyonel danışman ekibinden destek alabilirsiniz. Vize başvurusundan niyet mektubuna kadar tüm süreçlerde yanınızdayız."
          </p>
        </div>
      </div>
    ),
    'ergenlikte-dil-kaliplari': (
      <div className="space-y-10">
        <p className="text-xl text-slate-600 leading-relaxed font-light italic border-l-4 border-orange-500 pl-6">
          "Ergenlik bir kriz değil, bir yapının yeniden inşa sürecidir. Bu süreçte diliniz, ya bir duvar örer ya da bir köprü kurar."
        </p>
        <p className="text-slate-700 leading-relaxed text-lg">
          Ergenlik dönemindeki bir genci için bağımsızlık, nefes almak kadar hayati bir ihtiyaçtır. Ebeveynler olarak bu dönemde "kontrol etme" refleksiyle hareket ettiğimizde, karşımızda dirençli ve iletişime kapalı bir birey buluruz. NLP (Nöro-Linguistik Programlama) bize, zihnin dili nasıl işlediğini ve kelimelerin davranışları nasıl tetiklediğini gösterir.
        </p>
        <section className="space-y-6">
          <h3 className="text-2xl font-black text-purple-900 uppercase tracking-tight">1. "Neden" Yerine "Nasıl" Sorusuyla Vizyon Açın</h3>
          <p className="text-slate-700 leading-relaxed">
            "Neden ders çalışmıyorsun?" sorusu savunma mekanizmasını tetikler ve suçlayıcıdır. Zihin bu soruya mazeret üreterek yanıt verir. Bunun yerine <strong>"Hedeflerine ulaşmak için çalışma düzenini nasıl daha verimli hale getirebilirsin?"</strong> diye sormak, genci çözüm üretmeye ve strateji kurmaya yönlendirir.
          </p>
        </section>
        <div className="bg-purple-50 p-8 rounded-[2.5rem] border border-purple-100 shadow-inner my-12">
          <h4 className="font-black text-purple-950 uppercase tracking-widest text-sm mb-6">İletişim Dönüşüm Tablosu</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-red-100 shadow-sm">
              <span className="text-red-500 font-black text-[10px] uppercase tracking-widest block mb-2">Eski Kalıp (Bloke Edici)</span>
              <p className="text-slate-500 italic">"Bu odanın hali ne? Hemen topla şunu!"</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-green-100 shadow-sm">
              <span className="text-green-600 font-black text-[10px] uppercase tracking-widest block mb-2">Yeni Kalıp (NLP Temelli)</span>
              <p className="text-slate-900 font-bold italic">"Odanı toplu görmek, senin planlı biri olduğunu hissettiriyor. Toplamaya ne zaman başlamak istersin; şimdi mi yoksa akşam yemeğinden sonra mı?"</p>
            </div>
          </div>
        </div>
      </div>
    ),
    'meslek-secimi-hatalari': (
      <div className="space-y-10">
        <p className="text-xl text-slate-600 leading-relaxed font-light italic border-l-4 border-indigo-500 pl-6">
          "Meslek seçimi, sadece bir university tercihi değil; bir yaşam tarzı, bir kimlik ve gelecek projeksiyonu tasarımıdır."
        </p>
        <p className="text-slate-700 leading-relaxed text-lg">
          Gelecek tasarımı sürecinde en kritik viraj olan meslek seçimi, genellikle yetersiz veri ve yoğun toplumsal baskı altında yapılıyor. YUKA olarak binlerce öğrenciyle yaptığımız çalışmalarda, kariyer rotasını saptıran 5 temel hatayı analiz ettik.
        </p>
        <section className="space-y-6">
          <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">1. Sadece "Popülerliğe" Odaklanmak</h3>
          <p className="text-slate-700 leading-relaxed">
            Yapay zeka çağında, bugünün popüler mesleklerinin 10 yıl sonraki geçerliliği büyük bir soru işareti. Sadece trend olduğu için bir bölümü seçmek, hızı kesilen bir trene binmeye benzer.
          </p>
        </section>
        <div className="bg-indigo-900 text-white p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden my-20">
          <h4 className="text-amber-400 font-black text-xs uppercase tracking-[0.4em] mb-6">YUKA Analiz Özeti</h4>
          <p className="text-2xl font-light italic leading-relaxed text-indigo-50">
            "Kariyer bir varış noktası değil, bir rotadır."
          </p>
        </div>
      </div>
    ),
    'yapay-zeka-meslekler': (
      <div className="space-y-12">
        <p className="text-2xl text-slate-600 leading-relaxed font-light italic border-l-4 border-cyan-500 pl-8">
          "Yapay zeka meslekleri yok etmeyecek; mesleklerin içindeki 'rutin' olan her şeyi devralacak. Gelecek, algoritmanın hızını insani derinlikle sentezleyenlerin olacak."
        </p>

        <p className="text-slate-700 leading-relaxed text-lg">
          YUKA vizyonuyla, 2030 ve sonrasına damga vuracak, yapay zeka ile simbiyotik bir bağ kuracak öne çıkan stratejik meslekleri analiz ettik. İşte gelecek projeksiyonunuzdaki yeni duraklar:
        </p>

        <div className="space-y-16">
          <section className="group">
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-4">
              <span className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center font-black">01</span>
              Prompt Mimarı (Prompt Architect)
            </h3>
            <p className="text-slate-700 leading-relaxed pl-16">
              Sadece soru sormak değil, yapay zekanın "zihinsel modelini" anlayarak en verimli çıktıyı alacak karmaşık komut dizileri tasarlamak. Bu meslek, dil bilimini teknik bilgiyle birleştirir.
            </p>
          </section>

          <section className="group">
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-4">
              <span className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center font-black">02</span>
              Yapay Zeka Etik Uzmanı
            </h3>
            <p className="text-slate-700 leading-relaxed pl-16">
              Algoritmaların tarafsızlığını, veri gizliliğini ve yapay zeka kararlarının toplumsal etik değerlere uygunluğunu denetleyen profesyoneller. Hukuk ve felsefenin teknolojiyle buluşma noktası.
            </p>
          </section>

          <section className="group">
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-4">
              <span className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center font-black">03</span>
              Sanal Gerçeklik Mekan Tasarımcısı
            </h3>
            <p className="text-slate-700 leading-relaxed pl-16">
              Metaverse ve VR dünyalarında sadece estetik değil, insan psikolojisine uygun deneyim alanları, ofisler ve sosyal mekanlar inşa eden "geleceğin mimarları".
            </p>
          </section>

          <div className="bg-cyan-50 p-12 rounded-[3.5rem] border border-cyan-100 my-16 shadow-inner relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-200/20 rounded-full blur-2xl -mr-16 -mt-16"></div>
            <h4 className="font-black text-cyan-800 uppercase tracking-[0.3em] text-[10px] mb-8 italic">YUKA Strateji Notu</h4>
            <p className="text-lg text-slate-700 font-medium leading-relaxed italic">
              "Geleceğin dünyasında diploma bir bitiş çizgisi değil, sürekli öğrenme maratonunda bir su molasıdır. Teknik becerilerinizi her zaman insani duygularla (EQ) soslayın."
            </p>
          </div>

          <section className="group">
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-4">
              <span className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center font-black">04</span>
              Veri Dedektifi (Data Detective)
            </h3>
            <p className="text-slate-700 leading-relaxed pl-16">
              Büyük veri yığınları içindeki anlamlı örüntüleri bulan, anomalileri tespit eden ve veriden stratejik hikayeler çıkaran analistler.
            </p>
          </section>

          <section className="group">
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-4">
              <span className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center font-black">05</span>
              İnsan-Makine İş Birliği Yöneticisi
            </h3>
            <p className="text-slate-700 leading-relaxed pl-16">
              İş yerlerinde çalışanlarla yapay zeka araçları arasındaki iş akışını optimize eden, çatışmaları çözen ve verimliliği artıran yeni nesil İK liderleri.
            </p>
          </section>

          <section className="group">
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-4">
              <span className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center font-black">06</span>
              Dijital Rehabilitasyon Danışmanı
            </h3>
            <p className="text-slate-700 leading-relaxed pl-16">
              Teknoloji bağımlılığı, dijital yorgunluk ve sosyal medya etkileri üzerine uzmanlaşmış, bireylerin dijital dünyada sağlıklı bir denge kurmasını sağlayan psikologlar.
            </p>
          </section>

          <section className="group">
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-4">
              <span className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center font-black">07</span>
              Sürdürülebilirlik & İklim Teknolojileri Uzmanı
            </h3>
            <p className="text-slate-700 leading-relaxed pl-16">
              Yapay zekayı iklim kriziyle mücadelede kullanan, karbon ayak izini minimize eden algoritmalar geliştiren ve kurumlara rehberlik eden çevreci mühendisler.
            </p>
          </section>

          <section className="group">
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-4">
              <span className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center font-black">08</span>
              Kişiselleştirilmiş Eğitim Tasarımcısı
            </h3>
            <p className="text-slate-700 leading-relaxed pl-16">
              AI kullanarak her öğrencinin öğrenme hızına, karakter tipine (Enneagram) ve ilgi alanına göre özel müfredatlar hazırlayan eğitim mimarları.
            </p>
          </section>

          <section className="group">
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-4">
              <span className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center font-black">09</span>
              Yapay Zeka Marka Yöneticisi
            </h3>
            <p className="text-slate-700 leading-relaxed pl-16">
              Kurumların kullandığı yapay zeka asistanlarının "kişiliğini", dilini ve marka imajını tasarlayan yaratıcı stratejistler.
            </p>
          </section>

          <section className="group">
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-4">
              <span className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center font-black">10</span>
              Biyo-Bilişim Danışmanı
            </h3>
            <p className="text-slate-700 leading-relaxed pl-16">
              Genetik verileri ve biyolojik süreçleri yapay zeka ile analiz ederek kişiye özel sağlık çözümleri üreten uzmanlar.
            </p>
          </section>
        </div>

        <div className="bg-slate-900 text-white p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden my-20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <h4 className="text-cyan-400 font-black text-[10px] uppercase tracking-[0.4em] mb-6 italic">YUKA Gelecek Projeksiyonu</h4>
          <p className="text-2xl font-light italic leading-relaxed text-cyan-50">
            "En büyük risk, değişimin hızı değil; değişime direnerek eski yetkinliklerle yeni bir dünyada hayatta kalmaya çalışmaktır. Yusufçuk gibi çevik olun; havada asılı kalma ve her yöne manevra yapma gücünüz, merakınızdır."
          </p>
        </div>
      </div>
    ),
  };

  /* Component main return statement */
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <Link to="/blog" className="text-purple-600 font-bold text-sm hover:underline mb-8 inline-block">← Blog'a Dön</Link>
      
      <header className="mb-12">
        <span className={`text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 inline-block ${
          post.category === 'hızlı okuma' ? 'text-[#F15A24] bg-orange-50 border border-orange-200/60' :
          post.category === 'yurt dışı eğitim' ? 'text-emerald-600 bg-emerald-50 border border-emerald-200/60' :
          'text-purple-600 bg-purple-50 border border-purple-200/60'
        }`}>
          {post.category}
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 leading-tight">{post.title}</h1>
      </header>

      <article className="prose prose-purple max-w-none">
        {contentMap[post.id] || (
          <p className="text-slate-600 italic">Bu yazının içeriği yakında eklenecektir.</p>
        )}
      </article>

      <div className="mt-20 pt-12 border-t border-purple-100 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-2xl">🦋</div>
          <div>
            <p className="text-sm font-bold text-purple-900 leading-none">Eğitsel İşler Akademisi</p>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">BLOG YAZARI</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostDetail;