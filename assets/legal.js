/* Tellyro legal pages. The English text lives in privacy.html and terms.html, so it stays readable without
   JavaScript. This file holds the five translations. Each one mirrors the English section by section and block by
   block: when a fact changes, change it in the HTML and in all five languages, and update the date in both places. */
(()=>{
'use strict';
const locales=['en','de','tr','fr','es','it'];
const ux={
 de:{home:'Startseite',back:'Zur Website',on:'Auf dieser Seite',jump:'Zum Abschnitt springen',updated:'Aktualisiert: 4. Dezember 2026',privacy:'Datenschutzerklärung',terms:'Nutzungsbedingungen',area:'Kundenbereich',eyebrowPrivacy:'DATENSCHUTZ & DATEN',eyebrowTerms:'ABONNEMENTS & SERVICE',privacyLead:'Ihre Privatsphäre.',privacyEm:'Einfach erklärt.',termsLead:'Einfache Bedingungen.',termsEm:'Klare Erwartungen.',privacySubtitle:'Welche Daten wir erheben, wofür wir sie nutzen und welche Wahl Sie haben, wenn Sie Tellyro besuchen, einen Test oder Tarif anfragen oder den Support kontaktieren.',termsSubtitle:'Abonnements, Gerätebeschränkungen, Erstattungen und Verbraucherrechte verständlich erläutert.'},
 tr:{home:'Ana sayfa',back:'Web sitesine dön',on:'Bu sayfada',jump:'Bölüme git',updated:'Güncelleme: 4 Aralık 2026',privacy:'Gizlilik Politikası',terms:'Hizmet Koşulları',area:'Müşteri Alanı',eyebrowPrivacy:'GİZLİLİK VE VERİLER',eyebrowTerms:'ABONELİK VE HİZMET',privacyLead:'Gizliliğiniz.',privacyEm:'Açık ve anlaşılır.',termsLead:'Basit koşullar.',termsEm:'Net beklentiler.',privacySubtitle:'Tellyro’yu ziyaret ettiğinizde, deneme veya paket talep ettiğinizde ya da destekle görüştüğünüzde ne topladığımız, neden kullandığımız ve seçenekleriniz.',termsSubtitle:'Abonelik, cihaz sınırları, iadeler ve tüketici hakları hakkında bilgiler.'},
 fr:{home:'Accueil',back:'Retour au site',on:'Sur cette page',jump:'Aller à une section',updated:'Mis à jour le 4 décembre 2026',privacy:'Politique de confidentialité',terms:'Conditions d’utilisation',area:'Espace client',eyebrowPrivacy:'CONFIDENTIALITÉ & DONNÉES',eyebrowTerms:'ABONNEMENTS & SERVICE',privacyLead:'Vos données.',privacyEm:'En toute transparence.',termsLead:'Des conditions simples.',termsEm:'Des attentes claires.',privacySubtitle:'Les données recueillies, leurs utilisations et vos choix lorsque vous visitez Tellyro, demandez un essai ou une offre, ou contactez l’assistance.',termsSubtitle:'Abonnements, limites d’appareils, remboursements et droits des consommateurs, expliqués clairement.'},
 es:{home:'Inicio',back:'Volver al sitio',on:'En esta página',jump:'Ir a una sección',updated:'Actualizado: 4 de diciembre de 2026',privacy:'Política de privacidad',terms:'Términos del servicio',area:'Área de clientes',eyebrowPrivacy:'PRIVACIDAD Y DATOS',eyebrowTerms:'SUSCRIPCIONES Y SERVICIO',privacyLead:'Tu privacidad.',privacyEm:'Explicada con claridad.',termsLead:'Condiciones sencillas.',termsEm:'Expectativas claras.',privacySubtitle:'Qué recopilamos, para qué lo usamos y qué opciones tienes cuando visitas Tellyro, pides una prueba o un plan, o contactas con soporte.',termsSubtitle:'Suscripciones, límites de dispositivos, reembolsos y derechos del consumidor de forma clara.'},
 it:{home:'Home',back:'Torna al sito',on:'In questa pagina',jump:'Vai alla sezione',updated:'Aggiornato: 4 dicembre 2026',privacy:'Informativa sulla privacy',terms:'Termini di servizio',area:'Area clienti',eyebrowPrivacy:'PRIVACY E DATI',eyebrowTerms:'ABBONAMENTI E SERVIZIO',privacyLead:'La tua privacy.',privacyEm:'Spiegata con chiarezza.',termsLead:'Termini semplici.',termsEm:'Aspettative chiare.',privacySubtitle:'Cosa raccogliamo, perché lo usiamo e quali scelte hai quando visiti Tellyro, richiedi una prova o un piano oppure contatti l’assistenza.',termsSubtitle:'Abbonamenti, limiti dei dispositivi, rimborsi e diritti dei consumatori spiegati chiaramente.'}
};
// Contact card under the policy: [title, text, main button, second link]
const cards={
 de:{"alt":"Lieber WhatsApp? Schreiben Sie uns dort","privacy":["Ihre Daten, Ihr Anliegen","Die Schaltfläche öffnet unseren Support-Chat auf Telegram. Schreiben Sie, dass es um Ihre Daten geht.","Tellyro wegen meiner Daten kontaktieren","Nutzungsbedingungen lesen →"],"terms":["Rückerstattungen und Fragen","Die Schaltfläche öffnet unseren Support-Chat auf Telegram. Nennen Sie bei einem Rückerstattungsantrag die Angaben aus Abschnitt 05.","Rückerstattung beantragen oder fragen","Datenschutzerklärung lesen →"]},
 tr:{"alt":"WhatsApp’ı mı tercih ediyorsunuz? Bize oradan yazın","privacy":["Verileriniz, talebiniz","Düğme Telegram destek sohbetimizi açar. Mesajınızın verilerinizle ilgili olduğunu belirtin.","Verilerim için Tellyro’ya ulaş","Hizmet Koşulları’nı oku →"],"terms":["İadeler ve sorular","Düğme Telegram destek sohbetimizi açar. İade talebinde 05. bölümdeki bilgileri ekleyin.","İade iste veya soru sor","Gizlilik Politikası’nı oku →"]},
 fr:{"alt":"Vous préférez WhatsApp ? Écrivez-nous là-bas","privacy":["Vos données, votre demande","Le bouton ouvre notre assistance sur Telegram. Précisez que votre message concerne vos données.","Contacter Tellyro au sujet de mes données","Lire les conditions d’utilisation →"],"terms":["Remboursements et questions","Le bouton ouvre notre assistance sur Telegram. Pour un remboursement, joignez les informations de la section 05.","Demander un remboursement ou poser une question","Lire la politique de confidentialité →"]},
 es:{"alt":"¿Prefieres WhatsApp? Escríbenos allí","privacy":["Tus datos, tu solicitud","El botón abre nuestro chat de soporte en Telegram. Indica que tu mensaje trata sobre tus datos.","Contactar con Tellyro sobre mis datos","Leer los términos del servicio →"],"terms":["Reembolsos y preguntas","El botón abre nuestro chat de soporte en Telegram. Para un reembolso, incluye los datos del apartado 05.","Pedir un reembolso o preguntar","Leer la política de privacidad →"]},
 it:{"alt":"Preferisci WhatsApp? Scrivici lì","privacy":["I tuoi dati, la tua richiesta","Il pulsante apre la nostra chat di assistenza su Telegram. Specifica che il messaggio riguarda i tuoi dati.","Contatta Tellyro per i miei dati","Leggi i termini di servizio →"],"terms":["Rimborsi e domande","Il pulsante apre la nostra chat di assistenza su Telegram. Per un rimborso, includi i dati della sezione 05.","Chiedi un rimborso o fai una domanda","Leggi l’informativa sulla privacy →"]}
};
// Section = [heading, blocks]. A block is a paragraph or a list. Markup: **label** and [text](tg|wa|privacy|terms).
const translations={
de:{
 privacy:[
  ["Welche Daten wir erheben",[
   "Wir erheben, was wir für Tellyro brauchen:",
   [
    "**Kontodaten:** Name, E-Mail, Land, Angaben zu Test oder Tarif, Nachrichten, Zugangsdaten und Laufzeit.",
    "**Zahlungsdaten:** Zahlungsstatus, Zahlungsart und Referenz. Diese Website erfasst keine Kartendaten.",
    "**Nutzungsdaten:** aufgerufene Seiten, Sicherheitsereignisse, das Öffnen Ihres Konto-Links und welcher Ratgeber Sie zu uns geführt hat.",
    "**Gerätedaten:** Gerätetyp, Browser, IP-Adresse und für die Einrichtung MAC-Adresse oder Geräteschlüssel."]]],
  ["Wie wir Ihre Daten nutzen",[
   [
    "Um den Dienst bereitzustellen und zu pflegen",
    "Um Tests, Abonnements und Verlängerungen einzurichten und zu verwalten",
    "Um Konto-E-Mails und Erinnerungen zu senden",
    "Um Kundensupport zu leisten",
    "Um wegen Verlängerungen nachzufassen und Werbe-E-Mails und Angebote zu senden",
    "Um den Dienst zu schützen und zu verbessern"],
   "Rechtsgrundlagen sind Ihre Anfrage, unser Vertrag mit Ihnen, unser berechtigtes Interesse an einem sicheren Dienst und gesetzliche Pflichten."]],
  ["Datensicherheit",[
   "Wir schützen Ihre Daten mit verschlüsselten Verbindungen (HTTPS), verschlüsselt gespeicherten Passwörtern für Streaming-Konten und einer Anmeldung für unseren Verwaltungsbereich. Kein Online-Dienst ist vollkommen sicher."]],
  ["Dienste von Drittanbietern",[
   "Wir nutzen andere Unternehmen für Hosting und Sicherheit (Cloudflare), unsere Datenbank (Supabase, in Deutschland), E-Mail (Resend), Schriften (Google) und den Support-Chat (Telegram und WhatsApp). Sie haben eigene Datenschutzerklärungen und können Daten außerhalb Ihres Landes verarbeiten. Wir verkaufen Ihre Daten nicht an Werbetreibende."]],
  ["Speicherdauer",[
   "Wir speichern Ihre Daten, um den Dienst zu erbringen, wegen Verlängerungen nachzufassen und Werbe-E-Mails zu senden. Bitten Sie uns um Löschung, entfernen wir sie innerhalb von 30 Tagen aus unserer Datenbank, außer wenn wir sie aufgrund gesetzlicher Pflichten oder wegen eines Streitfalls behalten müssen."]],
  ["Ihre Rechte",[
   "Sie haben das Recht: Auskunft über Ihre Daten zu erhalten; ihre Berichtigung oder Löschung zu verlangen; Werbe-E-Mails abzubestellen; und eine Kopie Ihrer Daten zu erhalten. Sie können sich auch bei Ihrer Datenschutzbehörde beschweren."]],
  ["Cookies",[
   "Wir verwenden keine Werbe- oder Tracking-Cookies. Ihr Browser speichert Ihre Sprache und dass Sie unser Willkommensangebot gesehen haben. Cloudflare kann ein für die Sicherheit nötiges Cookie setzen."]],
  ["Datenschutz für Kinder",[
   "Unser Dienst ist für Erwachsene. Wir erheben nicht wissentlich personenbezogene Daten von Minderjährigen."]],
  ["Änderungen dieser Erklärung",[
   "Wir können diese Erklärung von Zeit zu Zeit aktualisieren. Änderungen erscheinen auf dieser Seite mit neuem Datum."]],
  ["Kontakt",[
   "Bei Fragen zum Datenschutz schreiben Sie unserem Support-Team auf [Telegram](tg) oder [WhatsApp](wa)."]]
 ],
 terms:[
  ["Annahme der Bedingungen",[
   "Diese Bedingungen gelten für tellyro.com, kostenlose Tests und Abonnements. Mit der Nutzung unseres Dienstes stimmen Sie ihnen zu. Wenn Sie nicht einverstanden sind, nutzen Sie ihn bitte nicht."]],
  ["Beschreibung des Dienstes",[
   "Tellyro bietet Streaming-Inhalte wie Live-TV, Filme und Serien sowie Hilfe bei der Einrichtung. Sie benötigen ein kompatibles Gerät, eine Player-App und eine stabile Internetverbindung."]],
  ["Kostenloser Test und Ihr Konto",[
   "Für einen kostenlosen Test sind keine Zahlungsdaten nötig; pro E-Mail-Adresse ist eine Anfrage möglich. Zur Aktivierung schreiben Sie unserem Team auf WhatsApp oder Telegram. Wir richten Ihr Konto ein und senden die Zugangsdaten per E-Mail oder im Chat. Eine Anfrage oder Bestätigungs-E-Mail allein ist noch keine Aktivierung.",
   "Halten Sie Ihre Zugangsdaten geheim. Sie sind für Ihr Konto verantwortlich."]],
  ["Abonnement und Zahlung",[
   "Tarife laufen 1, 3, 6, 12 oder 24 Monate und gelten für 1, 2 oder 3 Geräte gleichzeitig. Die Preise sind Gesamtpreise in USD.",
   "Zur Zahlung schreiben Sie uns auf [Telegram](tg) oder [WhatsApp](wa); diese Website nimmt keine Zahlungen an. Klären Sie vor der Zahlung den Gesamtpreis und mögliche Gebühren. Ihr Tarif beginnt, sobald wir die Zahlung bestätigt haben.",
   "Er endet am Ablaufdatum, wenn Sie nicht verlängern. Die Website verlängert nie automatisch. Zum Kündigen oder Ändern wenden Sie sich an den Support. Wer den Dienst nicht mehr nutzt, hat nicht schon deshalb Anspruch auf eine Rückerstattung."]],
  ["Rückerstattungen",[
   "Sie können innerhalb der ersten drei Tage nach der Aktivierung eine Rückerstattung beantragen. Dieselben drei Tage gelten nach der Aktivierung einer Verlängerung. Jeder Antrag wird geprüft; eine Rückerstattung ist nicht garantiert. Spätere Rückerstattungen liegen in unserem Ermessen.",
   "Schreiben Sie uns auf [Telegram](tg) oder [WhatsApp](wa) mit E-Mail-Adresse, Benutzername, Tarif, Zahlungsdatum, Zahlungsart und, falls vorhanden, Ihrer PR-Referenz. Senden Sie keine Kartennummern.",
   "Ihre gesetzlichen Verbraucherrechte bleiben unberührt, einschließlich eines etwaigen Widerrufsrechts in der EU oder im Vereinigten Königreich."]],
  ["Zulässige Nutzung",[
   "Der Dienst ist nur für die private Nutzung bestimmt, mit einem Stream pro Konto zur gleichen Zeit. Teilen oder verkaufen Sie keine Zugangsdaten, umgehen Sie keine Limits oder Sicherheitsmaßnahmen, verbreiten oder zeichnen Sie Inhalte nicht ohne Erlaubnis auf und nutzen Sie den Dienst nicht rechtswidrig."]],
  ["Hinweis zu Inhalten",[
   "Sie erwerben kein Eigentum an Sendern, Sendungen, Filmen oder Marken. Sender, Titel und Qualität können je nach Region variieren oder sich ändern. Sehen Sie nur Inhalte, die an Ihrem Wohnort rechtmäßig verfügbar sind."]],
  ["Verfügbarkeit des Dienstes",[
   "Wir bemühen uns um einen zuverlässigen Dienst, versprechen aber keinen unterbrechungsfreien Zugang. Wartung, Netzprobleme und Änderungen bei Anbietern können ihn unterbrechen. Angaben zur Anzahl von Sendern und Titeln sind nicht garantiert."]],
  ["Haftungsbeschränkung",[
   "Soweit gesetzlich zulässig, haften wir nicht für indirekte Schäden aus der Nutzung oder Nichtverfügbarkeit des Dienstes und nicht für Apps, Geräte und Plattformen Dritter. Rechte und Haftung, die gesetzlich nicht eingeschränkt werden dürfen, bleiben unberührt."]],
  ["Änderungen und Kontakt",[
   "Wir können diese Bedingungen für künftige Bestellungen ändern. Soweit gesetzlich vorgeschrieben, informieren wir Sie über wichtige Änderungen an einem laufenden Tarif. Bei Fragen oder Beschwerden schreiben Sie uns auf [Telegram](tg) oder [WhatsApp](wa)."]]
 ]},
tr:{
 privacy:[
  ["Topladığımız Bilgiler",[
   "Tellyro’yu sunmak için gerekenleri topluyoruz:",
   [
    "**Hesap Bilgileri:** ad, e-posta, ülke, deneme veya paket tercihleri, mesajlar, giriş bilgileri ve paket tarihleri.",
    "**Ödeme Verileri:** ödeme durumu, yöntemi ve referansı. Bu web sitesi kart bilgisi toplamaz.",
    "**Kullanım Verileri:** istenen sayfalar, güvenlik olayları, hesap bağlantınızın açılması ve sizi hangi rehberin yönlendirdiği.",
    "**Cihaz Bilgileri:** cihaz türü, tarayıcı, IP adresi ve kurulum için MAC adresi veya cihaz anahtarı."]]],
  ["Bilgilerinizi Nasıl Kullanıyoruz",[
   [
    "Hizmeti sunmak ve sürdürmek için",
    "Denemeleri, abonelikleri ve yenilemeleri kurmak ve yönetmek için",
    "Hesap e-postaları ve hatırlatmalar göndermek için",
    "Müşteri desteği vermek için",
    "Yenilemeler için iletişime geçmek, pazarlama e-postaları ve teklifler göndermek için",
    "Hizmeti güvende tutmak ve geliştirmek için"],
   "Hukuki dayanaklarımız talebiniz, sizinle olan anlaşmamız, güvenli bir hizmetteki meşru menfaatimiz ve yasal yükümlülüklerimizdir."]],
  ["Veri Güvenliği",[
   "Verilerinizi şifreli bağlantılar (HTTPS), şifrelenmiş olarak saklanan yayın hesabı parolaları ve yönetim alanımız için oturum açma ile koruyoruz. Hiçbir çevrim içi hizmet tamamen güvenli değildir."]],
  ["Üçüncü Taraf Hizmetleri",[
   "Barındırma ve güvenlik (Cloudflare), veritabanı (Supabase, Almanya’da), e-posta (Resend), yazı tipleri (Google) ve destek sohbeti (Telegram ve WhatsApp) için başka şirketlerden yararlanıyoruz. Bunların kendi gizlilik politikaları vardır ve verileri ülkeniz dışında işleyebilirler. Verilerinizi reklam verenlere satmıyoruz."]],
  ["Verilerin Saklanması",[
   "Verilerinizi hizmeti sunmak, yenilemeler için iletişime geçmek ve pazarlama e-postaları göndermek için saklarız. Silmemizi isterseniz, yasa gereği veya bir uyuşmazlık nedeniyle saklamamız gerekmedikçe 30 gün içinde veritabanımızdan kaldırırız."]],
  ["Haklarınız",[
   "Şu haklara sahipsiniz: kişisel verilerinize erişmek; düzeltilmesini veya silinmesini istemek; pazarlama e-postalarından çıkmak; ve verilerinizin bir kopyasını almak. Veri koruma kurumunuza şikâyette de bulunabilirsiniz."]],
  ["Çerezler",[
   "Reklam veya izleme çerezi kullanmıyoruz. Tarayıcınız dil tercihinizi ve karşılama teklifimizi gördüğünüzü saklar. Cloudflare güvenlik için gerekli bir çerez ayarlayabilir."]],
  ["Çocukların Gizliliği",[
   "Hizmetimiz yetişkinler içindir. Reşit olmayanlardan bilerek kişisel veri toplamayız."]],
  ["Bu Politikadaki Değişiklikler",[
   "Bu politikayı zaman zaman güncelleyebiliriz. Değişiklikler bu sayfada yeni bir tarihle yayımlanır."]],
  ["Bize Ulaşın",[
   "Gizlilikle ilgili sorularınız için destek ekibimize [Telegram](tg) veya [WhatsApp](wa) üzerinden yazın."]]
 ],
 terms:[
  ["Koşulların Kabulü",[
   "Bu koşullar tellyro.com, ücretsiz denemeler ve abonelikler için geçerlidir. Hizmetimizi kullanarak bunları kabul edersiniz. Kabul etmiyorsanız lütfen hizmeti kullanmayın."]],
  ["Hizmetin Tanımı",[
   "Tellyro canlı TV, film ve dizi gibi yayın içerikleri ile kurulum yardımı sunar. Uyumlu bir cihaz, bir oynatıcı uygulama ve istikrarlı bir internet bağlantısı gerekir."]],
  ["Ücretsiz Deneme ve Hesabınız",[
   "Ücretsiz deneme için ödeme bilgisi gerekmez; her e-posta adresiyle bir talep yapılabilir. Etkinleştirmek için ekibimize WhatsApp veya Telegram’dan yazın. Hesabınızı oluşturur, giriş bilgilerinizi e-postayla veya sohbette göndeririz. Talep ya da onay e-postası tek başına etkinleştirme değildir.",
   "Giriş bilgilerinizi gizli tutun. Hesabınızdan siz sorumlusunuz."]],
  ["Abonelik ve Ödeme",[
   "Paketler 1, 3, 6, 12 veya 24 ay sürer ve aynı anda 1, 2 veya 3 cihaz içindir. Fiyatlar tüm dönem için USD cinsindendir.",
   "Ödeme için bize [Telegram](tg) veya [WhatsApp](wa) üzerinden yazın; bu web sitesi ödeme almaz. Ödemeden önce toplam fiyatı ve olası ücretleri teyit edin. Paketiniz ödemenizi onayladığımızda başlar.",
   "Yenilemezseniz bitiş tarihinde sona erer. Web sitesi hiçbir zaman otomatik yenilemez. İptal veya değişiklik için destekle iletişime geçin. Kullanmayı bırakmak tek başına iade hakkı vermez."]],
  ["İadeler",[
   "Etkinleştirmeden sonraki ilk üç gün içinde iade isteyebilirsiniz. Aynı üç günlük süre, yenileme etkinleştirildikten sonra da geçerlidir. Her talep incelenir; iade garanti edilmez. Sonraki iadeler bizim takdirimizdedir.",
   "Bize [Telegram](tg) veya [WhatsApp](wa) üzerinden e-posta adresiniz, kullanıcı adınız, paket, ödeme tarihi ve yöntemi ile varsa PR- referansınızla yazın. Kart numarası göndermeyin.",
   "Bu, AB veya Birleşik Krallık’taki olası cayma hakkı dahil yasal tüketici haklarınızı sınırlamaz."]],
  ["Kabul Edilebilir Kullanım",[
   "Hizmet yalnızca kişisel izleme içindir; her hesapta aynı anda tek yayın izlenebilir. Giriş bilgilerini paylaşmayın veya satmayın, sınırları ya da güvenliği aşmayın, içeriği izinsiz dağıtmayın veya kaydetmeyin, hizmeti yasa dışı amaçla kullanmayın."]],
  ["İçerik Uyarısı",[
   "Hiçbir kanal, program, film veya marka üzerinde mülkiyet kazanmazsınız. Kanallar, içerikler ve kalite bölgeye göre farklılık gösterebilir veya değişebilir. Yalnızca bulunduğunuz yerde yasal olarak sunulan içerikleri izleyin."]],
  ["Hizmetin Kullanılabilirliği",[
   "Hizmeti güvenilir tutmaya çalışırız ancak kesintisiz erişim sözü vermeyiz. Bakım, ağ sorunları ve sağlayıcı değişiklikleri kesintiye yol açabilir. Kanal ve içerik sayıları garanti edilmez."]],
  ["Sorumluluğun Sınırlandırılması",[
   "Yasanın izin verdiği ölçüde, hizmetin kullanılmasından veya kullanılamamasından doğan dolaylı zararlardan ve üçüncü taraf uygulama, cihaz ve platformlardan sorumlu değiliz. Yasal olarak sınırlandırılamayan haklar ve sorumluluklar etkilenmez."]],
  ["Değişiklikler ve İletişim",[
   "Bu koşulları gelecekteki siparişler için güncelleyebiliriz. Mevcut paketinizdeki önemli değişiklikleri yasanın gerektirdiği durumlarda size bildiririz. Soru veya şikâyetleriniz için bize [Telegram](tg) veya [WhatsApp](wa) üzerinden yazın."]]
 ]},
fr:{
 privacy:[
  ["Les informations que nous recueillons",[
   "Nous recueillons ce qu’il nous faut pour fournir Tellyro :",
   [
    "**Informations de compte :** nom, e-mail, pays, choix d’essai ou d’offre, messages, identifiants et dates de l’offre.",
    "**Données de paiement :** statut, mode et référence du paiement. Ce site ne recueille aucune donnée de carte.",
    "**Données d’utilisation :** pages demandées, événements de sécurité, ouverture du lien de votre compte et le guide qui vous a amené.",
    "**Informations sur l’appareil :** type d’appareil, navigateur, adresse IP et, pour l’installation, adresse MAC ou clé de l’appareil."]]],
  ["Comment nous utilisons vos informations",[
   [
    "Pour fournir et maintenir le service",
    "Pour mettre en place et gérer les essais, abonnements et renouvellements",
    "Pour envoyer les e-mails liés au compte et des rappels",
    "Pour assurer l’assistance",
    "Pour vous relancer au sujet des renouvellements et envoyer des e-mails promotionnels et des offres",
    "Pour sécuriser et améliorer le service"],
   "Nos bases juridiques sont votre demande, notre contrat avec vous, notre intérêt légitime à un service sûr et nos obligations légales."]],
  ["Sécurité des données",[
   "Nous protégeons vos données par des connexions chiffrées (HTTPS), le stockage chiffré des mots de passe des comptes de streaming et une connexion obligatoire à notre espace d’administration. Aucun service en ligne n’est totalement sûr."]],
  ["Services tiers",[
   "Nous faisons appel à d’autres entreprises pour l’hébergement et la sécurité (Cloudflare), notre base de données (Supabase, en Allemagne), l’e-mail (Resend), les polices (Google) et l’assistance par messagerie (Telegram et WhatsApp). Elles ont leurs propres politiques de confidentialité et peuvent traiter des données hors de votre pays. Nous ne vendons pas vos données à des annonceurs."]],
  ["Conservation des données",[
   "Nous conservons vos données pour fournir le service, vous relancer au sujet des renouvellements et envoyer des e-mails promotionnels. Si vous nous demandez de les supprimer, nous les retirons de notre base de données sous 30 jours, sauf si la loi ou un litige nous oblige à les garder."]],
  ["Vos droits",[
   "Vous avez le droit : d’accéder à vos données personnelles ; d’en demander la correction ou la suppression ; de refuser les e-mails promotionnels ; et d’en recevoir une copie. Vous pouvez aussi saisir votre autorité de protection des données."]],
  ["Cookies",[
   "Nous n’utilisons aucun cookie publicitaire ou de suivi. Votre navigateur retient votre langue et le fait que vous avez vu notre offre de bienvenue. Cloudflare peut déposer un cookie nécessaire à la sécurité."]],
  ["Protection des enfants",[
   "Notre service est destiné aux adultes. Nous ne recueillons pas sciemment de données personnelles auprès de mineurs."]],
  ["Modifications de cette politique",[
   "Nous pouvons mettre à jour cette politique de temps à autre. Les changements apparaissent sur cette page avec une nouvelle date."]],
  ["Nous contacter",[
   "Pour toute question sur vos données, écrivez à notre assistance sur [Telegram](tg) ou [WhatsApp](wa)."]]
 ],
 terms:[
  ["Acceptation des conditions",[
   "Ces conditions s’appliquent à tellyro.com, aux essais gratuits et aux abonnements. En utilisant notre service, vous les acceptez. Si vous n’êtes pas d’accord, ne l’utilisez pas."]],
  ["Description du service",[
   "Tellyro propose des contenus en streaming, comme la télévision en direct, des films et des séries, ainsi qu’une aide à l’installation. Il vous faut un appareil compatible, une application de lecture et une connexion Internet stable."]],
  ["Essai gratuit et votre compte",[
   "L’essai gratuit ne demande aucune donnée de paiement ; une seule demande est possible par adresse e-mail. Pour l’activer, écrivez à notre équipe sur WhatsApp ou Telegram. Nous créons votre compte et envoyons vos identifiants par e-mail ou dans la discussion. La demande ou l’e-mail de confirmation ne vaut pas activation.",
   "Gardez vos identifiants secrets. Vous êtes responsable de votre compte."]],
  ["Abonnement et paiement",[
   "Les offres durent 1, 3, 6, 12 ou 24 mois, pour 1, 2 ou 3 appareils à la fois. Les prix sont en USD pour toute la période.",
   "Pour payer, écrivez-nous sur [Telegram](tg) ou [WhatsApp](wa) ; ce site n’encaisse aucun paiement. Avant de payer, confirmez le prix total et les éventuels frais. Votre offre commence dès que nous avons confirmé votre paiement.",
   "Elle prend fin à son échéance si vous ne la renouvelez pas. Le site ne renouvelle jamais automatiquement. Pour résilier ou modifier une offre, contactez l’assistance. Cesser d’utiliser le service ne donne pas à lui seul droit à un remboursement."]],
  ["Remboursements",[
   "Vous pouvez demander un remboursement dans les trois premiers jours suivant l’activation. Les mêmes trois jours s’appliquent après l’activation d’un renouvellement. Chaque demande est examinée ; le remboursement n’est pas garanti. Un remboursement ultérieur reste à notre discrétion.",
   "Écrivez-nous sur [Telegram](tg) ou [WhatsApp](wa) avec votre adresse e-mail, votre nom d’utilisateur, l’offre, la date et le mode de paiement et, le cas échéant, votre référence PR-. N’envoyez aucun numéro de carte.",
   "Cela ne limite pas vos droits légaux de consommateur, y compris un éventuel droit de rétractation dans l’UE ou au Royaume-Uni."]],
  ["Utilisation autorisée",[
   "Le service est réservé à un usage personnel, avec un seul flux à la fois par compte. Ne partagez ni ne revendez vos identifiants, ne contournez pas les limites ou la sécurité, ne diffusez ni n’enregistrez de contenus sans autorisation et n’utilisez pas le service de façon illégale."]],
  ["Avertissement sur les contenus",[
   "Vous n’acquérez aucun droit de propriété sur une chaîne, un programme, un film ou une marque. Les chaînes, les titres et la qualité peuvent varier selon la région ou évoluer. Ne regardez que des contenus légalement disponibles là où vous vivez."]],
  ["Disponibilité du service",[
   "Nous cherchons à offrir un service fiable, sans promettre un accès ininterrompu. La maintenance, le réseau et les changements chez les prestataires peuvent l’interrompre. Le nombre de chaînes et de titres n’est pas garanti."]],
  ["Limitation de responsabilité",[
   "Dans les limites permises par la loi, nous ne répondons pas des dommages indirects liés à l’utilisation ou à l’indisponibilité du service, ni des applications, appareils et plateformes de tiers. Les droits et responsabilités qui ne peuvent être légalement limités restent intacts."]],
  ["Modifications et contact",[
   "Nous pouvons modifier ces conditions pour les commandes futures. Lorsque la loi l’exige, nous vous informerons des changements importants d’une offre en cours. Pour une question ou une réclamation, écrivez-nous sur [Telegram](tg) ou [WhatsApp](wa)."]]
 ]},
es:{
 privacy:[
  ["Información que recopilamos",[
   "Recopilamos lo que necesitamos para ofrecer Tellyro:",
   [
    "**Información de la cuenta:** nombre, correo, país, opciones de prueba o plan, mensajes, datos de acceso y fechas del plan.",
    "**Datos de pago:** estado, método y referencia del pago. Este sitio no recoge datos de tarjeta.",
    "**Datos de uso:** páginas solicitadas, eventos de seguridad, apertura del enlace de tu cuenta y qué guía te trajo.",
    "**Información del dispositivo:** tipo de dispositivo, navegador, dirección IP y, para la instalación, dirección MAC o clave del dispositivo."]]],
  ["Cómo usamos tu información",[
   [
    "Para ofrecer y mantener el servicio",
    "Para configurar y gestionar pruebas, suscripciones y renovaciones",
    "Para enviar correos de la cuenta y recordatorios",
    "Para dar atención al cliente",
    "Para hacer seguimiento de las renovaciones y enviar correos comerciales y ofertas",
    "Para mantener seguro el servicio y mejorarlo"],
   "Nuestras bases legales son tu solicitud, nuestro acuerdo contigo, nuestro interés legítimo en un servicio seguro y nuestras obligaciones legales."]],
  ["Seguridad de los datos",[
   "Protegemos tus datos con conexiones cifradas (HTTPS), contraseñas de las cuentas de streaming guardadas cifradas y un inicio de sesión para nuestra zona de administración. Ningún servicio en línea es totalmente seguro."]],
  ["Servicios de terceros",[
   "Usamos otras empresas para el alojamiento y la seguridad (Cloudflare), nuestra base de datos (Supabase, en Alemania), el correo (Resend), las fuentes (Google) y el chat de soporte (Telegram y WhatsApp). Tienen sus propias políticas de privacidad y pueden tratar datos fuera de tu país. No vendemos tus datos a anunciantes."]],
  ["Conservación de los datos",[
   "Guardamos tus datos para ofrecer el servicio, hacer seguimiento de las renovaciones y enviar correos comerciales. Si nos pides borrarlos, los eliminaremos de nuestra base de datos en un plazo de 30 días, salvo que debamos conservarlos por ley o por una disputa."]],
  ["Tus derechos",[
   "Tienes derecho a: acceder a tus datos personales; pedir que se corrijan o se borren; dejar de recibir correos comerciales; y obtener una copia de tus datos. También puedes reclamar ante tu autoridad de protección de datos."]],
  ["Cookies",[
   "No usamos cookies publicitarias ni de rastreo. Tu navegador guarda tu idioma y que has visto nuestra oferta de bienvenida. Cloudflare puede instalar una cookie necesaria para la seguridad."]],
  ["Privacidad de los menores",[
   "Nuestro servicio es para adultos. No recopilamos a sabiendas datos personales de menores."]],
  ["Cambios en esta política",[
   "Podemos actualizar esta política de vez en cuando. Los cambios aparecen en esta página con una fecha nueva."]],
  ["Contacto",[
   "Para dudas de privacidad, escribe a nuestro equipo de soporte por [Telegram](tg) o [WhatsApp](wa)."]]
 ],
 terms:[
  ["Aceptación de los términos",[
   "Estos términos se aplican a tellyro.com, a las pruebas gratuitas y a las suscripciones. Al usar nuestro servicio, los aceptas. Si no estás de acuerdo, no lo uses."]],
  ["Descripción del servicio",[
   "Tellyro ofrece contenidos en streaming, como televisión en directo, películas y series, además de ayuda para la instalación. Necesitas un dispositivo compatible, una app reproductora y una conexión a internet estable."]],
  ["Prueba gratuita y tu cuenta",[
   "La prueba gratuita no requiere datos de pago y se admite una solicitud por correo electrónico. Para activarla, escribe a nuestro equipo por WhatsApp o Telegram. Creamos tu cuenta y enviamos tus datos de acceso por correo o en el chat. La solicitud o el correo de confirmación no activan la prueba.",
   "Mantén en privado tus datos de acceso. Eres responsable de tu cuenta."]],
  ["Suscripción y pagos",[
   "Los planes duran 1, 3, 6, 12 o 24 meses y permiten 1, 2 o 3 dispositivos a la vez. Los precios son en USD por todo el periodo.",
   "Para pagar, escríbenos por [Telegram](tg) o [WhatsApp](wa); este sitio no cobra pagos. Antes de pagar, confirma el precio total y los posibles cargos. Tu plan empieza cuando confirmamos tu pago.",
   "Termina en su fecha de vencimiento si no lo renuevas. El sitio nunca renueva automáticamente. Para cancelar o cambiar un plan, contacta con soporte. Dejar de usarlo no da por sí solo derecho a un reembolso."]],
  ["Reembolsos",[
   "Puedes pedir un reembolso durante los primeros tres días después de la activación. Los mismos tres días se aplican tras activarse una renovación. Cada solicitud se revisa; el reembolso no está garantizado. Los reembolsos posteriores quedan a nuestra discreción.",
   "Escríbenos por [Telegram](tg) o [WhatsApp](wa) con tu correo, usuario, plan, fecha y método de pago y, si la tienes, tu referencia PR-. No envíes números de tarjeta.",
   "Esto no limita tus derechos legales como consumidor, incluido cualquier derecho de desistimiento en la UE o el Reino Unido."]],
  ["Uso aceptable",[
   "El servicio es solo para uso personal, con una reproducción a la vez por cuenta. No compartas ni revendas tus datos de acceso, no eludas límites ni medidas de seguridad, no redistribuyas ni grabes contenidos sin permiso y no uses el servicio de forma ilegal."]],
  ["Aviso sobre los contenidos",[
   "No adquieres ninguna propiedad sobre canales, programas, películas ni marcas. Los canales, los títulos y la calidad pueden variar según la región o cambiar. Ve solo contenidos disponibles legalmente donde vives."]],
  ["Disponibilidad del servicio",[
   "Procuramos que el servicio sea fiable, pero no prometemos un acceso ininterrumpido. El mantenimiento, la red y los cambios de proveedores pueden interrumpirlo. El número de canales y títulos no está garantizado."]],
  ["Limitación de responsabilidad",[
   "En la medida que permita la ley, no respondemos de daños indirectos por usar o no poder usar el servicio, ni de apps, dispositivos y plataformas de terceros. Los derechos y responsabilidades que la ley no permite limitar no se ven afectados."]],
  ["Cambios y contacto",[
   "Podemos actualizar estos términos para futuros pedidos. Cuando la ley lo exija, te avisaremos de cambios importantes en un plan vigente. Para dudas o reclamaciones, escríbenos por [Telegram](tg) o [WhatsApp](wa)."]]
 ]},
it:{
 privacy:[
  ["Informazioni che raccogliamo",[
   "Raccogliamo ciò che serve per fornire Tellyro:",
   [
    "**Dati dell’account:** nome, e-mail, paese, scelte per prova o piano, messaggi, dati di accesso e date del piano.",
    "**Dati di pagamento:** stato, metodo e riferimento del pagamento. Questo sito non raccoglie dati di carte.",
    "**Dati di utilizzo:** pagine richieste, eventi di sicurezza, apertura del link del tuo account e quale guida ti ha portato.",
    "**Dati del dispositivo:** tipo di dispositivo, browser, indirizzo IP e, per l’installazione, indirizzo MAC o chiave del dispositivo."]]],
  ["Come usiamo le tue informazioni",[
   [
    "Per fornire e mantenere il servizio",
    "Per configurare e gestire prove, abbonamenti e rinnovi",
    "Per inviare e-mail sull’account e promemoria",
    "Per fornire assistenza clienti",
    "Per ricontattarti sui rinnovi e inviare e-mail commerciali e offerte",
    "Per mantenere sicuro il servizio e migliorarlo"],
   "Le nostre basi giuridiche sono la tua richiesta, il nostro accordo con te, il legittimo interesse a un servizio sicuro e gli obblighi di legge."]],
  ["Sicurezza dei dati",[
   "Proteggiamo i tuoi dati con connessioni cifrate (HTTPS), password degli account di streaming conservate cifrate e un accesso obbligatorio per la nostra area di amministrazione. Nessun servizio online è del tutto sicuro."]],
  ["Servizi di terze parti",[
   "Ci affidiamo ad altre aziende per hosting e sicurezza (Cloudflare), il database (Supabase, in Germania), l’e-mail (Resend), i caratteri (Google) e la chat di assistenza (Telegram e WhatsApp). Hanno proprie informative sulla privacy e possono trattare dati fuori dal tuo paese. Non vendiamo i tuoi dati agli inserzionisti."]],
  ["Conservazione dei dati",[
   "Conserviamo i tuoi dati per fornire il servizio, ricontattarti sui rinnovi e inviare e-mail commerciali. Se ci chiedi di cancellarli, li rimuoviamo dal nostro database entro 30 giorni, salvo che dobbiamo conservarli per legge o per una controversia."]],
  ["I tuoi diritti",[
   "Hai il diritto di: accedere ai tuoi dati personali; chiederne la correzione o la cancellazione; non ricevere più e-mail commerciali; e ottenerne una copia. Puoi anche presentare reclamo all’autorità per la protezione dei dati."]],
  ["Cookie",[
   "Non usiamo cookie pubblicitari o di tracciamento. Il browser memorizza la tua lingua e che hai visto la nostra offerta di benvenuto. Cloudflare può impostare un cookie necessario per la sicurezza."]],
  ["Privacy dei minori",[
   "Il nostro servizio è per adulti. Non raccogliamo consapevolmente dati personali di minori."]],
  ["Modifiche a questa informativa",[
   "Possiamo aggiornare questa informativa di tanto in tanto. Le modifiche compaiono in questa pagina con una nuova data."]],
  ["Contattaci",[
   "Per domande sulla privacy, scrivi al nostro team di assistenza su [Telegram](tg) o [WhatsApp](wa)."]]
 ],
 terms:[
  ["Accettazione dei termini",[
   "Questi termini si applicano a tellyro.com, alle prove gratuite e agli abbonamenti. Usando il nostro servizio li accetti. Se non sei d’accordo, non usarlo."]],
  ["Descrizione del servizio",[
   "Tellyro offre contenuti in streaming, come TV in diretta, film e serie, oltre all’aiuto per l’installazione. Servono un dispositivo compatibile, un’app di riproduzione e una connessione internet stabile."]],
  ["Prova gratuita e il tuo account",[
   "La prova gratuita non richiede dati di pagamento ed è possibile una richiesta per indirizzo e-mail. Per attivarla, scrivi al nostro team su WhatsApp o Telegram. Creiamo il tuo account e inviamo i dati di accesso via e-mail o in chat. La richiesta o l’e-mail di conferma da sole non sono un’attivazione.",
   "Tieni riservati i dati di accesso. Sei responsabile del tuo account."]],
  ["Abbonamento e pagamenti",[
   "I piani durano 1, 3, 6, 12 o 24 mesi e valgono per 1, 2 o 3 dispositivi contemporaneamente. I prezzi sono in USD per l’intero periodo.",
   "Per pagare, scrivici su [Telegram](tg) o [WhatsApp](wa); questo sito non riceve pagamenti. Prima di pagare, conferma il prezzo totale ed eventuali costi. Il piano inizia quando confermiamo il tuo pagamento.",
   "Termina alla scadenza se non lo rinnovi. Il sito non rinnova mai automaticamente. Per annullare o cambiare un piano, contatta l’assistenza. Smettere di usarlo non dà di per sé diritto a un rimborso."]],
  ["Rimborsi",[
   "Puoi chiedere un rimborso entro i primi tre giorni dall’attivazione. Gli stessi tre giorni valgono dopo l’attivazione di un rinnovo. Ogni richiesta viene esaminata; il rimborso non è garantito. I rimborsi successivi sono a nostra discrezione.",
   "Scrivici su [Telegram](tg) o [WhatsApp](wa) con e-mail, nome utente, piano, data e metodo di pagamento e, se presente, il riferimento PR-. Non inviare numeri di carta.",
   "Ciò non limita i tuoi diritti di consumatore previsti dalla legge, compreso un eventuale diritto di recesso nell’UE o nel Regno Unito."]],
  ["Uso consentito",[
   "Il servizio è solo per uso personale, con una sola riproduzione alla volta per account. Non condividere né rivendere i dati di accesso, non aggirare limiti o sicurezza, non ridistribuire né registrare contenuti senza permesso e non usare il servizio in modo illecito."]],
  ["Avvertenza sui contenuti",[
   "Non acquisisci alcuna proprietà su canali, programmi, film o marchi. Canali, titoli e qualità possono variare in base alla zona o cambiare. Guarda solo contenuti disponibili legalmente dove vivi."]],
  ["Disponibilità del servizio",[
   "Cerchiamo di offrire un servizio affidabile, ma non promettiamo un accesso ininterrotto. Manutenzione, problemi di rete e cambiamenti dei fornitori possono interromperlo. Il numero di canali e titoli non è garantito."]],
  ["Limitazione di responsabilità",[
   "Nei limiti consentiti dalla legge, non rispondiamo di danni indiretti legati all’uso o all’impossibilità di usare il servizio, né di app, dispositivi e piattaforme di terzi. Restano fermi i diritti e le responsabilità che la legge non consente di limitare."]],
  ["Modifiche e contatti",[
   "Possiamo aggiornare questi termini per gli ordini futuri. Quando la legge lo richiede, ti informeremo delle modifiche importanti a un piano in corso. Per domande o reclami, scrivici su [Telegram](tg) o [WhatsApp](wa)."]]
 ]}
};
const LINKS={"tg":"https://t.me/tellyrosupport","wa":"https://wa.me/message/KH6DHKLQHRNPO1","privacy":"/privacy","terms":"/terms"};
const docType=document.body.dataset.legal,other=docType==='privacy'?'terms':'privacy';
const sections=Array.from(document.querySelectorAll('.policy > section'));
const body=s=>Array.from(s.children).filter(c=>c.tagName!=='H2');
// Keep the English exactly as the HTML delivered it, so switching back needs no second copy of the text.
const english=sections.map(s=>({title:s.querySelector('.section-name').textContent,nodes:body(s).map(n=>n.cloneNode(true))}));
const ui=['.breadcrumbs','.eyebrow','.hero h1','.hero .lead','.tag','.toc-title','.mobile-toc summary','.back span','[data-card="title"]','[data-card="text"]','[data-card="alt"]','[data-card="primary"]','[data-card="secondary"]']
 .map(sel=>document.querySelector(sel)).map(el=>[el,el.innerHTML]);
const foot=Array.from(document.querySelectorAll('.footlinks a')).map(a=>[a,a.textContent]);
const englishTitle=document.title;
function setText(selector,val){const el=document.querySelector(selector);if(el)el.textContent=val}
function rich(el,text){const re=/\*\*([^*]+)\*\*|\[([^\]]+)\]\((tg|wa|privacy|terms)\)/g;let last=0,m;
 while((m=re.exec(text))){el.append(text.slice(last,m.index));
  if(m[1]){const b=document.createElement('strong');b.textContent=m[1];el.append(b)}
  else{const a=document.createElement('a');a.textContent=m[2];a.href=LINKS[m[3]];if(a.getAttribute('href').startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}el.append(a)}
  last=re.lastIndex}
 el.append(text.slice(last));return el}
const block=b=>{if(!Array.isArray(b))return rich(document.createElement('p'),b);const ul=document.createElement('ul');b.forEach(t=>ul.append(rich(document.createElement('li'),t)));return ul};
function fill(i,title,nodes){const s=sections[i];s.querySelector('.section-name').textContent=title;body(s).forEach(n=>n.remove());s.append(...nodes);
 document.querySelectorAll('.toc-links').forEach(nav=>{nav.querySelectorAll('a')[i].textContent=title})}
function setLang(raw){const lang=locales.includes(raw)?raw:'en',copy=ux[lang];document.documentElement.lang=lang;document.getElementById('site-lang').value=lang;
if(copy){
 setText('.breadcrumbs > a',copy.home);document.querySelector('.breadcrumbs').lastChild.textContent=copy[docType];
 setText('.eyebrow',copy[docType==='privacy'?'eyebrowPrivacy':'eyebrowTerms']);
 const h=document.querySelector('.hero h1');h.replaceChildren(document.createTextNode(copy[docType+'Lead']+' '));const em=document.createElement('em');em.textContent=copy[docType+'Em'];h.append(em);
 setText('.hero .lead',copy[docType+'Subtitle']);setText('.tag','● '+copy.updated);
 setText('.toc-title',copy.on);setText('.mobile-toc summary',copy.jump);setText('.back span',copy.back);
 const [title,text,primary,secondary]=cards[lang][docType];
 setText('[data-card="title"]',title);setText('[data-card="text"]',text);setText('[data-card="alt"]',cards[lang].alt);setText('[data-card="primary"]',primary);setText('[data-card="secondary"]',secondary);
 foot.forEach(([a,en])=>{const path=(a.getAttribute('href')||'').replace(/^\//,'').replace(/\.html$/,'');a.textContent=path===''||path==='index'?copy.home:path==='privacy'?copy.privacy:path==='terms'?copy.terms:path==='client'?copy.area:en});
 translations[lang][docType].forEach(([title,blocks],i)=>fill(i,title,blocks.map(block)));
 document.title=copy[docType]+' | Tellyro';
}else{
 ui.forEach(([el,html])=>{el.innerHTML=html});foot.forEach(([a,text])=>{a.textContent=text});
 english.forEach((s,i)=>fill(i,s.title,s.nodes.map(n=>n.cloneNode(true))));
 document.title=englishTitle;
}
try{localStorage.setItem('tellyro-lang',lang)}catch{}
}
let initial='en';try{initial=(new URLSearchParams(location.search).get('lang')||localStorage.getItem('tellyro-lang')||navigator.language.slice(0,2)||'en').toLowerCase()}catch{}
document.getElementById('site-lang').addEventListener('change',e=>setLang(e.target.value));setLang(initial);
// A translation changes the height of the text above a linked section, so go to the section again.
if(document.documentElement.lang!=='en'&&location.hash){const target=document.getElementById(location.hash.slice(1));if(target)target.scrollIntoView()}
})();
