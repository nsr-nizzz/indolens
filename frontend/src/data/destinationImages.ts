
const DESTINATION_IMAGES: Record<number, string> = {
  // Aceh
  1: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Masjid_raya_baiturahman_aceh.jpg/1920px-Masjid_raya_baiturahman_aceh.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20260730164204',
  2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Balohan_Sea_Port_from_the_hill_of_east_side_of_Weh_Island%2C_Sabang._Aceh.jpg/1920px-Balohan_Sea_Port_from_the_hill_of_east_side_of_Weh_Island%2C_Sabang._Aceh.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20201001125832',
  3: 'https://upload.wikimedia.org/wikipedia/commons/8/8e/Lampuuk_Beach%2C_Lhoknga%2C_Banda_Aceh%2C_Indonesia_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail_unscaled&_=20141216090654',
  4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Danau_Laut_Tawar_Takengon.jpg/1920px-Danau_Laut_Tawar_Takengon.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20201021055703',
  5: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Rubiah_Island_Aceh.jpg/1920px-Rubiah_Island_Aceh.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20100905080942',
  6: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Iboih_beach%2C_Sabang%2C_Aceh%3B_August_2010.jpg/1920px-Iboih_beach%2C_Sabang%2C_Aceh%3B_August_2010.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20180118032035',
  
  // Sumatera Utara
  7: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/Danau_Toba_dari_Samosir.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  8: 'https://upload.wikimedia.org/wikipedia/commons/6/6c/Maimun_Palace_Medan_Indonesia.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  9: 'https://upload.wikimedia.org/wikipedia/commons/e/e8/Sipiso-piso_Waterfalls.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  10: 'https://upload.wikimedia.org/wikipedia/commons/b/b0/Indonesia_-_Bukit_Lawang_%2826526940476%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  11: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Pulau_Samosir%2C_Sumatra_Utara_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  12: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Gunung_Sibayak_Sumatra.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Sumatera Barat
  13: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Ngaraisianok.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  14: 'https://upload.wikimedia.org/wikipedia/commons/f/f2/Jam_Gadang_2_by_Ikhvan.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  15: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Maninjau.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  16: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/View_of_Air_Manis_Beach_05.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  17: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Lembah_harau_50_kota.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  18: 'https://zjglidcehtsqqqhbdxyp.supabase.co/storage/v1/object/public/atourin/images/wilayah/kepulauan-mentawai-1666150158.jpeg?x-image-process=image/resize,p_100,limit_1/imageslim',
  
  // Riau
  19: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Istana_Kerajaan_Siak_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  20: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Candi_Muara_Takus_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Kepulauan Riau
  21: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Coconut_Tree_and_The_Blue-Green_Sea%2C_Pantai_Trikora%2C_Kabupaten_Bintan%2C_Provinasi_Kepri.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  22: 'https://upload.wikimedia.org/wikipedia/commons/1/17/Suasana_pagi_di_pantai_club_med_bintan.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  23: 'https://upload.wikimedia.org/wikipedia/commons/d/d6/Masjid_Raya_Sultan_Riau.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Jambi
  24: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Candi_Muaro_Jambi_dengan_langit_biru.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  25: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Pemandangan_Gunung_Kerinci_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Sumatera Selatan
  26: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Jembatan_Ampera_awak.JPG?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  27: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Danau_Ranau_tampak_dekat_Alun_alun.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  28: 'https://upload.wikimedia.org/wikipedia/commons/0/09/Jembatan_ponton_Pulo_Kemaro.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  29: 'https://assajidin.com/wp-content/uploads/2023/05/IMG-20230514-WA0031.jpg',
  
  // Bengkulu
  30: 'https://upload.wikimedia.org/wikipedia/commons/5/59/Front_gate_of_Fort_Marlborough%2C_Bengkulu_2015-04-19_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  31: 'https://upload.wikimedia.org/wikipedia/commons/1/13/Pantai_panjang_Bengkulu.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  32: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Danau_Dendam_Tak_Sudah%2C_Bengkulu.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Lampung
  33: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Pahawang_Island%2C_Indonesia_%28Unsplash%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  34: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Way_Kambas.JPG?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  35: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Anak_Krakatau%2C_janauary_2016.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Bangka Belitung
  36: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Tanjung_Tinggi_Beach%2C_Bangka-Belitung_Province%2C_Indonesia.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  37: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/Kaolin_Lake_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  38: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Parai_Tenggiri_Beach.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // DKI Jakarta
  39: 'https://upload.wikimedia.org/wikipedia/commons/4/49/Monumen_Nasional%2C_Jakarta%2C_Indonesia.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  40: 'https://upload.wikimedia.org/wikipedia/commons/b/b9/Fatahillah_Square_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  41: 'https://upload.wikimedia.org/wikipedia/commons/d/d2/TMII_Entrance.JPG?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  42: 'https://upload.wikimedia.org/wikipedia/commons/f/f2/East_side_of_Pari_Island%2C_Kepulauan_Seribu_National_Park.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  43: 'https://upload.wikimedia.org/wikipedia/commons/7/78/Ragunan_Zoo_Gate.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  44: 'https://golftimes.id/wp-content/uploads/2023/09/Pecenongan-dua.jpg',
  
  // Jawa Barat
  45: 'https://upload.wikimedia.org/wikipedia/commons/f/f0/Kawah_putih_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  46: 'https://upload.wikimedia.org/wikipedia/commons/9/9e/Tangkuban_Perahu_Mountain.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  47: 'https://upload.wikimedia.org/wikipedia/commons/3/36/Pangandaran_beach.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  48: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Papandayan_Crater.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  49: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Cukang_Taneuh_%28Green_Canyon_Indonesia%29_Deeper_Part.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  50: 'https://upload.wikimedia.org/wikipedia/commons/f/f5/Cangkuang_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  51: 'https://upload.wikimedia.org/wikipedia/commons/d/d9/Gunung_Gede_Pangrango_National_Park_-_Flickr_-_Lip_Kee_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  52: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/05/a6/e6/bd/pasar-baru-trade-center.jpg?w=2000&h=-1&s=1',
  
  // Banten
  53: 'https://upload.wikimedia.org/wikipedia/commons/b/b9/Tanjung_Lesung_Beach2.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  54: 'https://upload.wikimedia.org/wikipedia/commons/c/cb/TAMAN_NASIONAL_UJUNG_KULON.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  55: 'https://upload.wikimedia.org/wikipedia/commons/3/3f/Pantai_Anyer_Banten_Indonesia.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Jawa Tengah
  56: 'https://upload.wikimedia.org/wikipedia/commons/8/8c/Borobudur-Nothwest-view.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  57: 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Prambanan_Temple_Yogyakarta_Indonesia.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  58: 'https://upload.wikimedia.org/wikipedia/commons/0/0c/Lawang_Sewu_Semarang_2025.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  59: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Curug_Sewu.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  60: 'https://upload.wikimedia.org/wikipedia/commons/4/40/050_Dieng_at_Dawn.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  61: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Karimunjawa_Beach.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  62: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Gedong_Songo_IV%2C_1217.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  63: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Kota_Lama_Semarang_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  64: 'https://upload.wikimedia.org/wikipedia/commons/3/3b/Candi_Sukuh.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  65: 'https://upload.wikimedia.org/wikipedia/commons/f/f5/Museum_Purba_Krikilan_Sangiran.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // DI Yogyakarta
  66: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Kraton_Ngayogyakarta_Hadiningrat_%2849797461187%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  67: 'https://upload.wikimedia.org/wikipedia/commons/9/99/Pantai_parangtritis_%283%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  68: 'https://upload.wikimedia.org/wikipedia/commons/f/fd/Central_area_%28Umbul_Pasiraman%29_of_Taman_Sari_Jogja_%282025%29_-_img_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  69: 'https://upload.wikimedia.org/wikipedia/commons/3/35/Gardu_Pandang_Kaliurang_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  70: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Candi_Ratu_Boko.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  71: 'https://upload.wikimedia.org/wikipedia/commons/f/f7/Gunung_Merapi.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  72: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Malioboro_at_night.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=origina',
  73: 'https://upload.wikimedia.org/wikipedia/commons/2/28/10._Sate_Klathak_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  74: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Gerbang_depan_Museum_Vredeburg_Yogyakarta.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  75: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/Pantai_menganti.jpeg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Jawa Timur
  76: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Gunung_Bromo_sunrise_-_Indonesia.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  77: 'https://upload.wikimedia.org/wikipedia/commons/f/f5/Kawah-Ijen_Indonesia_Acidious-Lake-at_the-floor-of-the-crater-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  78: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/Pantai_Pulau_Merah.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  79: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Pulau_Sempu.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  80: 'https://upload.wikimedia.org/wikipedia/commons/7/79/Taman_Nasional_Baluran.jpeg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  81: 'https://upload.wikimedia.org/wikipedia/commons/1/13/Candi_Penataran.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  82: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/The_beautiful_madakaripura_waterfall.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  83: 'https://upload.wikimedia.org/wikipedia/commons/c/c6/Pantai_Papuma%2C_Bagian_Selatan.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  84: 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Gunung_Semeru.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  85: 'https://upload.wikimedia.org/wikipedia/commons/f/f8/Madura_Fisherman%27s_Traditional_Boat.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  86: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Koleksi_House_Of_Sampoerna.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Bali
  87: 'https://upload.wikimedia.org/wikipedia/commons/f/f8/Double_Six_Beach.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=origina',
  88: 'https://upload.wikimedia.org/wikipedia/commons/3/3f/Broken_Beach.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  89: 'https://upload.wikimedia.org/wikipedia/commons/3/32/Tanah_Lot%2C_Bali%2C_Indonesia%2C_20220827_0957_1098.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  90: 'https://upload.wikimedia.org/wikipedia/commons/7/7c/Pura_Taman_Saraswati%2C_Ubud%2C_Bali%2C_20220823_0848_0265.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  91: 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Besakih_Bali_Indonesia_Pura-Besakih-02.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  92: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Pandawa_Beach%2C_Bali%2C_Indonesia.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  93: 'https://upload.wikimedia.org/wikipedia/commons/c/c0/Brantan_Bali_Pura-Ulun-Danu-Bratan-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  94: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Garuda_Mount.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  95: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Tegallalang_Rice_Terraces_Bali.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  96: 'https://upload.wikimedia.org/wikipedia/commons/7/77/Ayunan_di_Menjangan_Resort.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=origina',
  97: 'https://upload.wikimedia.org/wikipedia/commons/f/f5/Gunung_Batur%2C_Kintamani_MWD_24.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  98: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Pantai_Sanur_Bali_di_sore_hari.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  99: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Pura_Luhur_Uluwatu%2C_Bali%2C_20220826_0939_0983.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  100: 'https://upload.wikimedia.org/wikipedia/commons/3/39/Ubud_market_%2816870234508%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Nusa Tenggara Barat
  101: 'https://upload.wikimedia.org/wikipedia/commons/a/ac/Gili_Trawangan.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  102: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Gunung_Rinjani_dan_danau_Segara_Anak.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  103: 'https://lomboktraveling.id/wp-content/uploads/2026/07/WhatsApp-Image-2025-10-13-at-08.43.41.jpeg',
  104: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Desa_Sade%2C_Lombok.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  105: 'https://www.gotravelaindonesia.com/wp-content/uploads/Air-Terjun-Sendang-Gile.jpg',
  
  // Nusa Tenggara Timur
  106: 'https://upload.wikimedia.org/wikipedia/commons/6/6d/Pesona_naga_Komodo_Taman_Nasional_Komodo_NTT.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  107: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Pulau_Padar_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  108: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Wikiearth-Taman_Nasional_Kelimutu.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  109: 'https://upload.wikimedia.org/wikipedia/commons/c/c6/Kampung_Wae_Rebo.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  110: 'https://indonesiakaya.com/wp-content/uploads/2020/10/desa-bena-1290.jpg',
  111: 'https://zjglidcehtsqqqhbdxyp.supabase.co/storage/v1/object/public/atourin/images/destination/rote/pantai-nemberala-profile1638944140.png?x-image-process=image/resize,p_100,limit_1/imageslim',
  
  // Kalimantan Barat
  112: 'https://upload.wikimedia.org/wikipedia/commons/3/30/Pasir_Panjang_Beach%2C_Singkawang_City.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  113: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/Singkawang_temple_101221-10563.JPG?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Kalimantan Tengah
  114: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Wikiearth-Orang_utan_Taman_Nasional_Tanjung_Puting.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Kalimantan Selatan
  115: 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Pasar_Terapung_Lok_Baintan_%285%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  116: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Masjid_Sultan_Suriansyah_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  117: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Sungai_Amandit%2C_Loksado_5.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Kalimantan Timur
  118: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Derawan_Island_East_Kalimantan.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  119: 'https://upload.wikimedia.org/wikipedia/commons/f/f5/Labuan_Cermin_Lake_%28June_2026%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  120: 'https://travelspromo.com/wp-content/uploads/2022/01/Penampakan-pusat-souvenir-di-Wisata-Budaya-Pampang.jpg',
  
  // Kalimantan Utara
  121: 'https://upload.wikimedia.org/wikipedia/commons/9/92/Pantai_Amal_%282%29.JPG?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Sulawesi Utara
  122: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Bunaken_Marine_Park_%287%29.JPG?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  123: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Lake_Linow_2020.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  124: 'https://upload.wikimedia.org/wikipedia/commons/1/17/Bukit_Kasih.JPG?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  125: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Lembeh_Island_view_from_Port_of_Bitung.JPG?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Gorontalo
  126: 'https://upload.wikimedia.org/wikipedia/commons/3/37/Saronde_Island_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  127: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/de/a9/ae/photo0jpg.jpg?w=800&h=500&s=1',
  
  // Sulawesi Tengah
  128: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Patung_Palindo_Lembah_Bada_Taman_Nasional_Lore_Lindu.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  129: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Kabalutan_Bajau_village.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  130: 'https://www.djkn.kemenkeu.go.id/files/images/2020/07/ft1.jpeg',
  
  // Sulawesi Barat
  131: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Rumah_Adat_Mamasa_%28Banua_Sura%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Sulawesi Selatan
  132: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/Traditional_Toraja_House.JPG?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  133: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/PANTAI_LOSARI_MAKASSAR.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  134: 'https://upload.wikimedia.org/wikipedia/commons/9/98/Air_Terjun_Bantimurung.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  135: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/Pulau_Samalona%2C_Makasar%2C_Indonesia_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  136: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Fort_Rotterdam%2C_Makassar%2C_Indonesia_-_20100227-02.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Sulawesi Tenggara
  137: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Triggers%2C_roma%2C_wakatobi%2C_2018_%2830873297137%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  138: 'https://asset.kompas.com/crops/Que0XdMbs6ymtVKGXZC1eA6BSzE=/0x0:1280x853/1200x800/data/photo/2022/08/26/63088f6069ac8.jpeg',
  
  // Maluku Utara
  139: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/TOLIRE_lake%2C_Ternate%2C_North_Moluccas.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Maluku
  140: 'https://upload.wikimedia.org/wikipedia/commons/a/aa/Bandaneira-0039.JPG?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  141: 'https://upload.wikimedia.org/wikipedia/commons/9/9c/Lokasi_Wisata_Pantai_Natsepa_Ambon.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Papua Barat
  142: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Aku_dan_Alamku.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Papua Barat Daya
  143: 'https://upload.wikimedia.org/wikipedia/commons/8/88/Raja_Ampat%2C_Mutiara_Indah_di_Timur_Indonesia.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Papua
  144: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Sentani_Lake.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Papua Pegunungan
  145: 'https://upload.wikimedia.org/wikipedia/commons/3/36/Festival_Lembah_Baliem.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  
  // Papua Selatan
  146: 'https://upload.wikimedia.org/wikipedia/commons/1/17/Melaleuca.Sp_lahan_basah_TN_Wasur.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
}

export default DESTINATION_IMAGES
