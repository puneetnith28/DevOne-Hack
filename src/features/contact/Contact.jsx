import ContactSocials from "./ContactSocials";
import { Helmet, HelmetProvider } from "react-helmet-async";

function Contact() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>Puneet Yadav | Contact</title>
      </Helmet>
      <div className="flex w-full flex-col gap-x-8 gap-y-8 bg-mainBg px-8 pt-5 xl:flex-row xl:divide-x-2 xl:divide-accentColor">
        <div className="xl:w-1/2 ">
          <ContactSocials />
        </div>
      </div>
    </HelmetProvider>
  );
}

export default Contact;
