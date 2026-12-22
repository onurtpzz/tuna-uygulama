# Tuna uygulama kabuğu

Tuna bebek takip sayfasını telefona uygulama olarak kurmaya yarayan küçük, durağan bir sayfa (GitHub Pages).
İçinde adres, PIN ya da kayıt yoktur: adres kurulumda Tuna'nın kendi menüsünden adres çubuğunun `#` kısmıyla gelir
(bu kısım hiçbir sunucuya gönderilmez) ve yalnız o telefonda saklanır. iPhone'da son bilinen durum da yalnız o telefonun hafızasında tutulur; bu depoya ya da
başka bir yere gönderilmez.

Servis çalışanı (`sw.js`) Tuna'nın bildirimlerini gösterir. Bildirim izni bu sayfada istenir; telefonun bildirim
adresi yalnız Tuna sayfasına verilir, kabuk onu hiçbir yere göndermez ve saklamaz. Bildirim metni uçtan uca
şifreli gelir ve yalnız telefonda açılır.