import { useState } from "react";
import Header from "./Header.jsx";
import ServiceList from "./ServiceList.jsx";
import BookingForm from "./BookingForm.jsx";
import HowItWorks from "./HowItWorks.jsx";
import Footer from "./Footer.jsx";
import { DEMO_BUSY_SLOTS } from "./services.js";

export default function App() {
  const [service, setService] = useState("");

  return (
    <>
      <Header />

      <main className="main">
        <div className="container layout">
          <div>
            <h1>ჩაიწერე ვიზიტზე ონლაინ</h1>
            <p className="intro">
              აირჩიე პროცედურა, დღე და საათი. ჩაწერას დავადასტურებთ დარეკვით.
            </p>
            <ServiceList selected={service} onSelect={setService} />
          </div>

          <BookingForm
            service={service}
            onService={setService}
            busySlots={DEMO_BUSY_SLOTS}
          />
        </div>

        <HowItWorks />
      </main>

      <Footer />
    </>
  );
}
