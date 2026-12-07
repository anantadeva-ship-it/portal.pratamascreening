/*
 * Konfigurasi portal pembayaran.
 * Ganti accountNumber, accountName, dan qrImage dengan data resmi milik administrator.
 * qrImage dapat berupa path relatif (contoh: "assets/qris.png"). Jangan gunakan QRIS contoh.
 */
window.PAYMENT_CONFIG = {
  destinationUrl: "https://anantadeva-ship-it.github.io/pratamascreeningv2/",
  methods: [
    { id: "dana", name: "DANA", mark: "D", tone: "dana", accountNumber: "085856985288", accountName: "Danik Fitriani", qrImage: "qris-pratm-store.png" },
    { id: "seabank", name: "SeaBank", mark: "S", tone: "seabank", accountNumber: "9014 9062 0192", accountName: "Ananta Deva Pratama G.P.", qrImage: "qris-pratm-store.png" },
    { id: "jago", name: "Bank Jago", mark: "J", tone: "jago", accountNumber: "1006 4481 3082", accountName: "Ananta Deva Pratama G.P.", qrImage: "qris-pratm-store.png" },
    { id: "gopay", name: "GoPay", mark: "G", tone: "gopay", accountNumber: "085856985288", accountName: "Ananta Deva Pratama G.P.", qrImage: "qris-pratm-store.png" },
    { id: "superbank", name: "Superbank", mark: "S", tone: "superbank", accountNumber: "0000 2014 3418", accountName: "Ananta Deva Pratama G.P.", qrImage: "qris-pratm-store.png" }
  ]
};
