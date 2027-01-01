import { Metadata } from "next";

const EMAIL = "contact@rasztabiga.me";

export const metadata: Metadata = {
  title: "CarTracker - Support",
  description: "Help and contact for the CarTracker app for iPhone (PL/EN).",
  alternates: { canonical: "https://rasztabiga.me/cartracker/support" },
};

export default function SupportPage() {
  return (
    <>
      <h1>CarTracker: wsparcie / support</h1>
      <p>
        <a href="#pl">Polski</a> · <a href="#en">English</a>
      </p>

      <section id="pl" lang="pl">
        <h2>Wsparcie</h2>
        <p>
          Masz pytanie, problem lub pomysł? Napisz na{" "}
          <a href={`mailto:${EMAIL}?subject=CarTracker`}>{EMAIL}</a>. Podaj
          wersję aplikacji (Auto → O aplikacji), model iPhone&apos;a i wersję
          iOS. Nie wysyłaj dokumentów z danymi osobowymi, jeśli nie są
          potrzebne.
        </p>

        <h3>Nie widzę danych na drugim urządzeniu</h3>
        <p>
          Sprawdź, czy oba urządzenia używają tego samego konta Apple, czy
          iCloud jest włączony dla CarTracker w Ustawieniach iOS i czy na koncie
          jest wolne miejsce. Pierwsza synchronizacja ze zdjęciami może chwilę
          potrwać, więc zostaw aplikację otwartą przy połączeniu z internetem.
        </p>

        <h3>Czy synchronizacja to kopia zapasowa?</h3>
        <p>
          Nie. Wpis usunięty na jednym urządzeniu zniknie też z pozostałych.
        </p>

        <h3>Aplikacja nie podpowiada stacji paliw</h3>
        <p>
          Sprawdź zgodę na lokalizację w Ustawieniach iOS i połączenie z
          internetem. Stację zawsze możesz wpisać ręcznie.
        </p>

        <h3>Nie dostaję przypomnień</h3>
        <p>
          Włącz je w aplikacji (Auto → Powiadomienia) i sprawdź, czy CarTracker
          ma zgodę na powiadomienia w Ustawieniach iOS.
        </p>

        <h3>Skan paragonu odczytał złe wartości</h3>
        <p>
          Zrób zdjęcie w dobrym świetle, z całym paragonem w kadrze. Przed
          zapisaniem możesz poprawić każdą wartość.
        </p>
      </section>

      <hr />

      <section id="en" lang="en">
        <h2>Support</h2>
        <p>
          Do you have a question, a problem or an idea? Write to{" "}
          <a href={`mailto:${EMAIL}?subject=CarTracker`}>{EMAIL}</a>. Include
          the app version (Car → About), your iPhone model and the iOS version.
          Please do not send documents with personal data unless they are
          needed.
        </p>

        <h3>My data is missing on another device</h3>
        <p>
          Check that both devices use the same Apple Account, that iCloud is
          turned on for CarTracker in iOS Settings, and that the account has
          free storage. The first sync with photos can take a while, so keep the
          app open with an internet connection.
        </p>

        <h3>Is syncing a backup?</h3>
        <p>
          No. An entry deleted on one device also disappears from the others.
        </p>

        <h3>The app does not suggest a fuel station</h3>
        <p>
          Check the location permission in iOS Settings and your internet
          connection. You can always type the station in.
        </p>

        <h3>I do not get reminders</h3>
        <p>
          Turn them on in the app (Car → Notifications) and check that
          CarTracker is allowed to send notifications in iOS Settings.
        </p>

        <h3>The receipt scan read wrong values</h3>
        <p>
          Take the photo in good light with the whole receipt in the frame. You
          can correct every value before saving.
        </p>
      </section>
    </>
  );
}
