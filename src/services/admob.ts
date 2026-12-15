import { Capacitor } from '@capacitor/core';
import {
  AdMob,
  BannerAdSize,
  BannerAdPosition,
  InterstitialAdPluginEvents,
} from '@capacitor-community/admob';

const BANNER_ID = 'ca-app-pub-4198207563829403/8833816055';
const INTERSTITIAL_ID = 'ca-app-pub-4198207563829403/5069830869';

let tiklamaSayaci = 0;
let gecisReklamiHazir = false;
let gecisYukleniyor = false;
let gecisGosteriliyor = false;
let baslatildi = false;
let baslatmaTamamlandi = false;

function withTimeout<T>(promise: Promise<T>, ms = 6000): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('AdMob timeout')), ms);
    promise
      .then((val) => {
        clearTimeout(timer);
        resolve(val);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

export function isNativeApp(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export async function reklamlariBaslat() {
  if (baslatildi) return;
  baslatildi = true;

  if (!isNativeApp()) {
    return;
  }

  try {
    await withTimeout(AdMob.initialize({ initializeForTesting: false }), 6000);
    baslatmaTamamlandi = true;
  } catch (e) {
    console.log('AdMob baslatma atlandi:', e);
    return;
  }

  try {
    await withTimeout(
      AdMob.showBanner({
        adId: BANNER_ID,
        adSize: BannerAdSize.ADAPTIVE_BANNER,
        position: BannerAdPosition.BOTTOM_CENTER,
        margin: 0,
      }),
      6000
    );
  } catch (e) {
    console.log('Banner gosterimi atlandi:', e);
  }

  try {
    await AdMob.addListener(InterstitialAdPluginEvents.Loaded, () => {
      gecisReklamiHazir = true;
      gecisYukleniyor = false;
    });

    await AdMob.addListener(InterstitialAdPluginEvents.FailedToLoad, () => {
      gecisReklamiHazir = false;
      gecisYukleniyor = false;
    });

    await AdMob.addListener(InterstitialAdPluginEvents.Dismissed, () => {
      gecisGosteriliyor = false;
      gecisReklamiHazir = false;
      setTimeout(() => {
        void gecisReklaminiYukle();
      }, 800);
    });

    await AdMob.addListener(InterstitialAdPluginEvents.FailedToShow, () => {
      gecisGosteriliyor = false;
      gecisReklamiHazir = false;
    });

    await gecisReklaminiYukle();
  } catch (e) {
    console.log('Gecis reklami hazirlama atlandi:', e);
  }
}

async function gecisReklaminiYukle() {
  if (!baslatmaTamamlandi || gecisYukleniyor || gecisReklamiHazir) return;
  gecisYukleniyor = true;
  try {
    await withTimeout(AdMob.prepareInterstitial({ adId: INTERSTITIAL_ID }), 8000);
    gecisReklamiHazir = true;
  } catch {
    gecisReklamiHazir = false;
  } finally {
    gecisYukleniyor = false;
  }
}

export async function tiklamadaReklamKontrol() {
  if (!isNativeApp() || !baslatmaTamamlandi) return;

  tiklamaSayaci++;
  if (tiklamaSayaci >= 5 && gecisReklamiHazir && !gecisGosteriliyor) {
    tiklamaSayaci = 0;
    gecisReklamiHazir = false;
    gecisGosteriliyor = true;
    try {
      await withTimeout(AdMob.showInterstitial(), 8000);
    } catch (e) {
      gecisGosteriliyor = false;
      console.log('Gecis reklami gosterilemedi:', e);
    }
  } else if (!gecisReklamiHazir && !gecisYukleniyor && !gecisGosteriliyor) {
    void gecisReklaminiYukle();
  }
}
