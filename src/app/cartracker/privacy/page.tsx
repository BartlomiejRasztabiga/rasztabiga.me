import { Metadata } from "next";

const EMAIL = "contact@rasztabiga.me";

export const metadata: Metadata = {
  title: "CarTracker - Privacy Policy",
  description: "Privacy policy of the CarTracker app for iPhone (PL/EN).",
  alternates: { canonical: "https://rasztabiga.me/cartracker/privacy" },
};

// Based on the TermsFeed template. Keep the credit links at the end of both versions:
// TermsFeed's terms of use do not allow removing them from free texts.
export default function PrivacyPage() {
  const email = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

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
          Ta polityka opisuje, jakie dane przetwarza aplikacja CarTracker, po co
          to robi i jakie masz prawa. Najważniejsze: aplikacja nie wymaga
          zakładania konta, nie ma reklam ani analityki, a jej twórca nie ma
          dostępu do danych, które w niej zapisujesz.
        </p>

        <h3>Definicje</h3>
        <ul>
          <li>
            <strong>Aplikacja</strong>: CarTracker, dziennik samochodu na
            iPhone&apos;a.
          </li>
          <li>
            <strong>Twórca</strong>: Bartłomiej Rasztabiga, kontakt: {email}.
          </li>
          <li>
            <strong>Dane osobowe</strong>: informacje o zidentyfikowanej lub
            możliwej do zidentyfikowania osobie.
          </li>
          <li>
            <strong>Usługi Apple</strong>: iCloud, Mapy Apple i App Store.
          </li>
        </ul>

        <h3>Jakie dane przetwarza Aplikacja i po co</h3>
        <ul>
          <li>
            <strong>Twoje wpisy</strong>: auta (także numer rejestracyjny i VIN,
            jeśli je podasz), tankowania, serwisy, opony, polisy, umowy, wydatki
            oraz dodane zdjęcia i dokumenty. Służą do prowadzenia dziennika,
            statystyk i przypomnień.
          </li>
          <li>
            <strong>Lokalizacja</strong>: za Twoją zgodą, aby podpowiedzieć
            stację paliw przy tankowaniu. Współrzędne trafiają w zapytaniu do
            Map Apple. Aplikacja nie śledzi Cię w tle i nie zapisuje historii
            Twojego położenia, a jedynie stację, którą wybierzesz.
          </li>
          <li>
            <strong>Aparat i wybrane pliki</strong>: do skanowania paragonów,
            dodawania dokumentów i zdjęcia auta. Tekst z paragonu jest
            rozpoznawany na urządzeniu.
          </li>
          <li>
            <strong>Powiadomienia</strong>: przypomnienia o terminach są
            planowane na urządzeniu.
          </li>
        </ul>
        <p>
          Zgody na lokalizację, aparat i powiadomienia możesz cofnąć w każdej
          chwili w Ustawieniach iOS. Stację i dane z paragonu możesz wtedy
          wpisać ręcznie.
        </p>

        <h3>Gdzie są przechowywane dane z Aplikacji</h3>
        <p>
          Wpisy są zapisywane na Twoim urządzeniu. Jeśli używasz iCloud,
          Aplikacja synchronizuje je między Twoimi urządzeniami przez Twoją
          prywatną bazę iCloud, na Twoim koncie Apple. Synchronizację możesz
          wyłączyć dla Aplikacji w Ustawieniach iOS, w sekcji iCloud. Kopie
          zapasowe urządzenia też mogą zawierać te dane, zależnie od Twoich
          ustawień.
        </p>

        <h3>Udostępnianie danych</h3>
        <p>
          Dane z Aplikacji nie trafiają do Twórcy ani do nikogo poza Usługami
          Apple opisanymi wyżej. Nie są sprzedawane ani używane do reklam.
          Przetwarzanie danych przez Apple opisuje{" "}
          <a href="https://www.apple.com/legal/privacy/">
            polityka prywatności Apple
          </a>
          .
        </p>
        <p>
          Twórca może otrzymywać od Apple zbiorcze statystyki z App Store, a
          jeśli włączysz udostępnianie danych deweloperom w Ustawieniach iOS,
          także raporty o awariach. Nie zawierają one Twoich wpisów.
        </p>

        <h3>Przechowywanie i usuwanie danych</h3>
        <p>
          Dane z Aplikacji pozostają na urządzeniu i w iCloud, dopóki ich nie
          usuniesz. Wpisy i całe auta usuniesz w Aplikacji. Usunięcie Aplikacji
          kasuje dane z urządzenia, ale nie z iCloud. Te usuniesz w Ustawieniach
          iOS, w zarządzaniu miejscem na koncie iCloud.
        </p>

        <h3>Kontakt ze wsparciem</h3>
        <p>
          Jeśli napiszesz do Twórcy, przetworzy on Twój adres e-mail i treść
          wiadomości. To jedyne dane osobowe, które do niego trafiają w związku
          z Aplikacją, poza informacjami od Apple opisanymi wyżej.
        </p>
        <ul>
          <li>
            <strong>Administrator danych</strong>: Bartłomiej Rasztabiga,{" "}
            {email}.
          </li>
          <li>
            <strong>Cel i podstawa prawna</strong>: odpowiedź na wiadomość i
            rozwiązanie problemu, czyli prawnie uzasadniony interes (art. 6 ust.
            1 lit. f RODO).
          </li>
          <li>
            <strong>Okres przechowywania</strong>: tak długo, jak wymaga tego
            obsługa zgłoszenia, lub dłużej, jeśli wymaga tego prawo.
          </li>
          <li>
            <strong>Odbiorcy</strong>: dostawca poczty e-mail (OVHcloud), a
            także uprawnione organy, jeśli wymaga tego prawo.
          </li>
          <li>
            <strong>Dobrowolność</strong>: podanie danych jest dobrowolne, ale
            bez adresu e-mail nie da się odpowiedzieć.
          </li>
        </ul>

        <h3>Twoje prawa</h3>
        <p>
          Zgodnie z RODO możesz poprosić o dostęp do swoich danych, ich
          sprostowanie, usunięcie lub ograniczenie przetwarzania oraz wnieść
          sprzeciw. Napisz na {email}. Odpowiedź otrzymasz w ciągu miesiąca, a w
          skomplikowanych sprawach termin może się wydłużyć o kolejne dwa
          miesiące. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych
          Osobowych. Twórca nie podejmuje decyzji w sposób zautomatyzowany i nie
          profiluje użytkowników.
        </p>
        <p>
          Danymi zapisanymi w Aplikacji zarządzasz samodzielnie, bo Twórca nie
          ma do nich dostępu.
        </p>

        <h3>Bezpieczeństwo</h3>
        <p>
          Dane z Aplikacji chronią zabezpieczenia iOS i Twojego konta Apple.
          Żaden sposób przesyłania ani przechowywania danych nie jest jednak w
          pełni bezpieczny, więc warto ustawić kod urządzenia i dwuskładnikowe
          uwierzytelnianie konta Apple.
        </p>

        <h3>Prywatność dzieci</h3>
        <p>
          Aplikacja nie jest skierowana do dzieci poniżej 13 lat, a Twórca nie
          zbiera świadomie ich danych. Jeśli dziecko przesłało swoje dane w
          wiadomości, napisz na {email}, a zostaną usunięte.
        </p>

        <h3>Zmiany polityki</h3>
        <p>Nowa wersja pojawi się na tej stronie razem z datą aktualizacji.</p>

        <h3>Kontakt</h3>
        <p>Pytania o prywatność: {email}.</p>

        <p>
          <small>
            Przygotowano na podstawie{" "}
            <a href="https://www.termsfeed.com/pl/blog/wzor-polityki-prywatnosci/">
              wzoru polityki prywatności TermsFeed
            </a>
            .
          </small>
        </p>
      </section>

      <hr />

      <section id="en" lang="en">
        <h2>Privacy policy</h2>
        <p>Last updated: January 1, 2027</p>
        <p>
          This policy describes what data the CarTracker app processes, why, and
          what rights you have. In short: the app requires no account, has no
          ads and no analytics, and its developer has no access to the data you
          save in it.
        </p>

        <h3>Definitions</h3>
        <ul>
          <li>
            <strong>App</strong>: CarTracker, a car logbook for iPhone.
          </li>
          <li>
            <strong>Developer</strong>: Bartłomiej Rasztabiga, contact: {email}.
          </li>
          <li>
            <strong>Personal data</strong>: information about an identified or
            identifiable person.
          </li>
          <li>
            <strong>Apple services</strong>: iCloud, Apple Maps and the App
            Store.
          </li>
        </ul>

        <h3>What data the App processes and why</h3>
        <ul>
          <li>
            <strong>Your entries</strong>: cars (including the plate number and
            VIN, if you enter them), fill-ups, services, tires, insurance
            policies, contracts, expenses, and the photos and documents you add.
            They are used for the logbook, statistics and reminders.
          </li>
          <li>
            <strong>Location</strong>: with your permission, to suggest the
            station for a fill-up. The coordinates are sent in a request to
            Apple Maps. The App does not track you in the background and does
            not keep a history of your location, only the station you choose.
          </li>
          <li>
            <strong>Camera and selected files</strong>: to scan receipts, attach
            documents and add a photo of your car. Receipt text is recognized on
            the device.
          </li>
          <li>
            <strong>Notifications</strong>: reminders are scheduled on the
            device.
          </li>
        </ul>
        <p>
          You can revoke the location, camera and notification permissions at
          any time in iOS Settings. You can then enter the station and the
          receipt data manually.
        </p>

        <h3>Where the App&apos;s data is stored</h3>
        <p>
          Entries are saved on your device. If you use iCloud, the App syncs
          them between your devices through your private iCloud database, in
          your Apple Account. You can turn syncing off for the App in iOS
          Settings, in the iCloud section. Device backups may also contain this
          data, depending on your settings.
        </p>

        <h3>Sharing data</h3>
        <p>
          The App&apos;s data does not go to the Developer or to anyone other
          than the Apple services described above. It is not sold or used for
          advertising. Apple&apos;s own processing is described in{" "}
          <a href="https://www.apple.com/legal/privacy/">
            Apple&apos;s privacy policy
          </a>
          .
        </p>
        <p>
          The Developer may receive aggregated App Store statistics from Apple
          and, if you turn on sharing with app developers in iOS Settings, crash
          reports. They do not contain your entries.
        </p>

        <h3>Keeping and deleting data</h3>
        <p>
          The App&apos;s data stays on the device and in iCloud until you delete
          it. You can delete entries and whole cars in the App. Deleting the App
          removes the data from the device, but not from iCloud. To delete the
          iCloud data, use iCloud storage management in iOS Settings.
        </p>

        <h3>Contacting support</h3>
        <p>
          If you write to the Developer, your email address and message are
          processed. This is the only personal data the Developer receives in
          connection with the App, apart from the information from Apple
          described above.
        </p>
        <ul>
          <li>
            <strong>Data controller</strong>: Bartłomiej Rasztabiga, {email}.
          </li>
          <li>
            <strong>Purpose and legal basis</strong>: replying and solving the
            problem, which is a legitimate interest (Art. 6(1)(f) GDPR).
          </li>
          <li>
            <strong>Retention</strong>: for as long as handling the request
            requires, or longer if the law requires it.
          </li>
          <li>
            <strong>Recipients</strong>: the email provider (OVHcloud), and
            authorities entitled to the data if the law requires it.
          </li>
          <li>
            <strong>Voluntary</strong>: providing the data is voluntary, but a
            reply is not possible without an email address.
          </li>
        </ul>

        <h3>Your rights</h3>
        <p>
          Under the GDPR you can ask for access to your data, its correction,
          deletion or restriction of processing, and you can object to
          processing. Write to {email}. You will get a reply within a month; in
          complex cases this can be extended by two more months. You can also
          lodge a complaint with your data protection authority, in Poland the
          President of the Personal Data Protection Office. The Developer makes
          no automated decisions and does not profile users.
        </p>
        <p>
          You manage the data saved in the App yourself, because the Developer
          has no access to it.
        </p>

        <h3>Security</h3>
        <p>
          The App&apos;s data is protected by the security of iOS and of your
          Apple Account. No way of sending or storing data is completely secure,
          so it is worth setting a device passcode and two-factor authentication
          for your Apple Account.
        </p>

        <h3>Children&apos;s privacy</h3>
        <p>
          The App is not directed at children under 13, and the Developer does
          not knowingly collect their data. If a child has sent their data in a
          message, write to {email} and it will be deleted.
        </p>

        <h3>Changes to this policy</h3>
        <p>A new version will appear on this page with its update date.</p>

        <h3>Contact</h3>
        <p>Questions about privacy: {email}.</p>

        <p>
          <small>
            Based on the{" "}
            <a href="https://www.termsfeed.com/pl/blog/wzor-polityki-prywatnosci/">
              TermsFeed privacy policy template
            </a>
            .
          </small>
        </p>
      </section>
    </>
  );
}
