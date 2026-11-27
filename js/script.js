  /* ====== EDIT DATA DI SINI SAJA ====== */
  const DATA = {
    instagram: "heppygitar",              // username tanpa @
    whatsapp:  "6285801296492",           // format 62..., tanpa + atau 0 di depan
    telepon:   "6285801296492",
    alamat:    "Heppy Gitar, Pemalang, Jawa Tengah",  // tulis alamat lengkap (jalan, no, kecamatan) kalau mau
  lat:       -6.8826204,                 // koordinat pin toko dari link Google Maps
  lng:       109.1446204,
  linkMaps:  "https://maps.app.goo.gl/idMUyc174c2ws668A",
    produk:    ["Gitar elektrik", "Gitar akustik", "Senar gitar", "Tas & softcase gitar", "Pick gitar", "Strap, capo, tuner & aksesoris"],
    pesanWA:   "Halo Heppy Gitar, saya mau tanya stok dan harga."
  };
  /* =================================== */

  const $ = id => document.getElementById(id);
  
  $("ig-text").textContent = "@" + DATA.instagram;
  $("c-ig").href = "https://www.instagram.com/heppygitar?evlk=MTB2amVxdHliamNp" + DATA.instagram;

  $("wa-text").textContent = "+" + DATA.whatsapp;
  $("c-wa").href = "https://wa.me/6285801296492" + DATA.whatsapp + "?text=" + encodeURIComponent(DATA.pesanWA);

  $("tel-text").textContent = DATA.telepon;
  $("c-tel").href = "tel:" + DATA.telepon;

  $("map").src = "https://maps.google.com/maps?q=" + DATA.lat + "," + DATA.lng + "&z=17&output=embed";
  $("rute").href = DATA.linkMaps;
  $("alamat").textContent = DATA.alamat;

  DATA.produk.forEach(l => {
    const li = document.createElement("li");
    li.textContent = l;
    $("produk").appendChild(li);
  });

  $("tahun").textContent = new Date().getFullYear();
