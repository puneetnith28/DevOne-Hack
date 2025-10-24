function ContactSocials() {
  const socials = [
    {
      social: "email",
      un: "puneetnith28@gmail.com",
      href: "mailto:puneetnith28@gmail.com",
    },
    {
      social: "github",
      un: "puneetnith28",
      href: "https://www.github.com/puneetnith28/",
    },
    {
      social: "linkedin",
      un: "puneet-yadav-541166325",
      href: "https://www.linkedin.com/in/puneet-yadav-541166325?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    },
    {
      social: "instagram",
      un: "puneetyadav1625",
      href: "https://www.instagram.com/puneetyadav1625/",
    },
  ];
  return (
    <div className="line-container flex flex-col">
      <p className="  text-3xl text-textColor">Reach Out Via Socials </p>
      <div className="flex flex-col space-y-2 pt-5">
        <p className="line text-base text-textColor md:text-2xl">
          .socials &#123;{" "}
        </p>
        {socials.map((social) => {
          return (
            <div className="  line text-base md:text-2xl" key={social.social}>
              <span className="pl-5 text-textColor md:pl-8">
                {social.social}:
              </span>
              <a
                className=" pl-2 text-base text-accentColor hover:underline md:text-2xl"
                href={social.href}
                target="_blank"
                rel="noreferrer"
              >
                {social.un};
              </a>
            </div>
          );
        })}
        <p className="line text-base text-textColor md:text-2xl">&#125;</p>
      </div>
    </div>
  );
}

export default ContactSocials;
