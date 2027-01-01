import { Metadata } from "next";

const EMAIL = "contact@rasztabiga.me";

export const metadata: Metadata = {
  title: "CarTracker - Privacy Policy",
  description: "Privacy policy of the CarTracker app for iPhone (PL/EN).",
  alternates: { canonical: "https://rasztabiga.me/cartracker/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <h1>CarTracker: polityka prywatności / privacy policy</h1>
      <p>
        <a href="#pl">Polski</a> · <a href="#en">English</a>
      </p>

      <section id="pl" lang="pl">
        <h2>Polityka prywatności</h2>
        <p>Ostatnia aktualizacja: 1 stycznia 2027</p>
        <p>
          CarTracker to dziennik samochodu na iPhone&apos;a. Nie wymaga
          zakładania konta, nie ma reklam, analityki ani własnego serwera.
          Twórca aplikacji nie ma dostępu do danych, które w niej zapisujesz.
        </p>

        <h3>Gdzie są Twoje dane</h3>
        <p>
          Auta, tankowania, serwisy, opony, polisy, umowy, wydatki, zdjęcia i
          dokumenty są zapisywane na Twoim urządzeniu. Jeśli używasz iCloud,
          aplikacja synchronizuje je między Twoimi urządzeniami przez Twoją
          prywatną bazę iCloud. Przechowuje je wtedy Apple, na Twoim koncie.
          Synchronizację możesz wyłączyć dla tej aplikacji w Ustawieniach iOS, w
          sekcji iCloud.
        </p>

        <h3>Lokalizacja</h3>
        <p>
          Za Twoją zgodą aplikacja odczytuje położenie przy dodawaniu
          tankowania, żeby podpowiedzieć stację paliw. Współrzędne trafiają w
          zapytaniu do usługi Mapy Apple. Aplikacja nie śledzi Cię w tle i nie
          zapisuje historii Twojego położenia. Zapisuje tylko stację, którą
          wybierzesz. Zgodę możesz cofnąć w Ustawieniach iOS i wpisywać stacje
          ręcznie.
        </p>

        <h3>Aparat i zdjęcia</h3>
        <p>
          Aparat i wybrane przez Ciebie pliki służą do skanowania paragonów,
          dodawania dokumentów do wpisów i zdjęcia auta. Tekst z paragonu jest
          rozpoznawany na urządzeniu. Zapisane zdjęcia i dokumenty są
          przechowywane tak samo jak pozostałe dane.
        </p>

        <h3>Powiadomienia</h3>
        <p>
          Przypomnienia o terminach są planowane na urządzeniu. Możesz je
          wyłączyć w aplikacji lub w Ustawieniach iOS.
        </p>

        <h3>Dane, które przekazuje Apple</h3>
        <p>
          Apple może udostępniać twórcom zbiorcze statystyki z App Store, a
          jeśli włączysz udostępnianie danych deweloperom w Ustawieniach iOS,
          także raporty o awariach. Nie zawierają one wpisów z aplikacji.
          Przetwarzanie danych przez Apple opisuje{" "}
          <a href="https://www.apple.com/legal/privacy/">
            polityka prywatności Apple
          </a>
          .
        </p>

        <h3>Usuwanie danych</h3>
        <p>
          Wpisy i całe auta usuniesz w aplikacji. Usunięcie aplikacji kasuje
          dane z urządzenia, ale nie z iCloud. Dane z iCloud usuniesz w
          Ustawieniach iOS, w zarządzaniu miejscem na koncie iCloud. Kopie
          zapasowe urządzenia mogą zawierać dane aplikacji, zależnie od Twoich
          ustawień.
        </p>

        <h3>Kontakt ze wsparciem</h3>
        <p>
          Jeśli napiszesz e-mail, Twój adres i treść wiadomości posłużą tylko do
          udzielenia odpowiedzi i rozwiązania problemu. Administratorem tych
          danych jest Bartłomiej Rasztabiga, a podstawą przetwarzania jest
          prawnie uzasadniony interes, czyli obsługa zgłoszeń (art. 6 ust. 1
          lit. f RODO). Są przechowywane tak długo, jak wymaga tego obsługa
          zgłoszenia. Możesz poprosić o dostęp do nich, ich poprawienie lub
          usunięcie, ograniczenie przetwarzania albo wnieść sprzeciw. Możesz też
          złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych.
        </p>

        <h3>Zmiany i kontakt</h3>
        <p>
          Zmiany tej polityki pojawią się na tej stronie razem z nową datą.
          Pytania: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </section>

      <hr />

      <section id="en" lang="en">
        <h2>Privacy policy</h2>
        <p>Last updated: January 1, 2027</p>
        <p>
          CarTracker is a car logbook for iPhone. It requires no account and has
          no ads, no analytics and no server of its own. The developer has no
          access to the data you save in it.
        </p>

        <h3>Where your data is</h3>
        <p>
          Cars, fill-ups, services, tires, insurance policies, contracts,
          expenses, photos and documents are saved on your device. If you use
          iCloud, the app syncs them between your devices through your private
          iCloud database. Apple then stores them in your account. You can turn
          syncing off for this app in iOS Settings, in the iCloud section.
        </p>

        <h3>Location</h3>
        <p>
          With your permission, the app reads your location when you add a
          fill-up, to suggest the station. The coordinates are sent in a request
          to the Apple Maps service. The app does not track you in the
          background and does not keep a history of your location. It saves only
          the station you choose. You can revoke the permission in iOS Settings
          and enter stations manually.
        </p>

        <h3>Camera and photos</h3>
        <p>
          The camera and the files you select are used to scan receipts, attach
          documents to entries and add a photo of your car. Receipt text is
          recognized on the device. Saved photos and documents are stored in the
          same way as your other data.
        </p>

        <h3>Notifications</h3>
        <p>
          Reminders are scheduled on the device. You can turn them off in the
          app or in iOS Settings.
        </p>

        <h3>Data provided by Apple</h3>
        <p>
          Apple may give developers aggregated App Store statistics and, if you
          turn on sharing with app developers in iOS Settings, crash reports.
          They do not contain your entries. Apple&apos;s own processing is
          described in{" "}
          <a href="https://www.apple.com/legal/privacy/">
            Apple&apos;s privacy policy
          </a>
          .
        </p>

        <h3>Deleting data</h3>
        <p>
          You can delete entries and whole cars in the app. Deleting the app
          removes the data from the device, but not from iCloud. To delete the
          iCloud data, use iCloud storage management in iOS Settings. Device
          backups may contain the app&apos;s data, depending on your settings.
        </p>

        <h3>Contacting support</h3>
        <p>
          If you send an email, your address and message are used only to reply
          and solve the problem. The data controller is Bartłomiej Rasztabiga,
          and the legal basis is the legitimate interest in handling support
          requests (Art. 6(1)(f) GDPR). They are kept for as long as handling
          the request requires. You can ask for access, correction, deletion or
          restriction of processing, or object to it. You can also lodge a
          complaint with your data protection authority.
        </p>

        <h3>Changes and contact</h3>
        <p>
          Changes to this policy are published on this page with a new date.
          Questions: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </section>
    </>
  );
}
