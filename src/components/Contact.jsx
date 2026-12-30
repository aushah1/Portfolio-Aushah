import React from "react";
import Text from "./Text";
import { FaGithub, FaLinkedin, FaFileAlt } from "react-icons/fa";

const links = [
  { name: "GitHub", Icon: FaGithub, href: "https://github.com/aushah1" },
  { name: "LinkedIn", Icon: FaLinkedin, href: "https://www.linkedin.com/in/aushahgw" },
  {
    name: "Resume",
    Icon: FaFileAlt,
    href: "https://drive.google.com/file/d/1wJEfsSgbri8D6bMxQGU2fjiLFTehiK40/view?usp=sharing",
  },
];

const swalTheme = {
  background: "#111",
  color: "#fff",
  confirmButtonColor: "#ffe81f",
  customClass: { confirmButton: "swal-confirm" },
};

const Contact = () => {
  const [result, setResult] = React.useState("");
  const [isButtonDisabled, setIsButtonDisabled] = React.useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    setIsButtonDisabled(true); // Disable button on submit

    const formData = new FormData(event.target);
    formData.append("access_key", "5e6bc9dc-7f9d-4db7-9a34-59bded8813c5");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    const { default: Swal } = await import("sweetalert2");

    if (data.success) {
      setResult("Form Submitted Successfully");
      Swal.fire({ title: "Success!", text: "Your message has been sent.", icon: "success", ...swalTheme });
      event.target.reset();
    } else {
      Swal.fire({ title: "Error!", text: data.message || "Something went wrong.", icon: "error", ...swalTheme });
      setResult(data.message);
    }

    setIsButtonDisabled(false);
  };

  return (
    <div id="contact" className="container mx-auto text-white">
      <h1 className="relative h-[100px]">
        <Text
          text="contact"
          flex={false}
          alpha={false}
          stroke={false}
          weight={true}
          textColor="#ffe81f"
          strokeColor="#ff0000"
          minFontSize={12}
        />
      </h1>
      <div className="form mx-auto lg:w-1/2 w-[90%] border border-[#ffe81f]/50 p-4 rounded-2xl mt-10">
        <form onSubmit={onSubmit} className="w-full p-5 md:p-10" id="form">
          <p className="text-gray-100 font-bold text-xl mb-2">Let's connect!</p>
          <input
            type="text"
            id="name"
            aria-label="Your name"
            placeholder="Your Name ..."
            name="name"
            required
            className="mb-2 bg-transparent w-full rounded-md border py-2 pl-2 pr-4"
          />
          <input
            type="email"
            id="email"
            aria-label="Your email"
            placeholder="Your Email ..."
            name="email"
            required
            className="mb-2 bg-transparent w-full rounded-md border py-2 pl-2 pr-4"
          />
          <textarea
            name="message"
            required
            id="textarea"
            aria-label="Your message"
            cols="30"
            rows="4"
            placeholder="Your Message ..."
            className="mb-2 bg-transparent w-full rounded-md border py-2 pl-2 pr-4"
          />
          <button
            type="submit"
            disabled={isButtonDisabled}
            className={`w-full py-3 border rounded-xl text-gray-100 font-semibold text-xl ${
              isButtonDisabled
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-transparent"
            }`}>
            {isButtonDisabled ? "Please wait..." : "Send Message"}
          </button>
          <p className="text-center text-gray-400 mt-2">{result}</p>
        </form>
      </div>
      <div className="flex flex-wrap justify-center gap-4 mt-8 px-4">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-[#ffe81f]/50 bg-black/60 px-5 py-3 font-semibold transition-all hover:-translate-y-1 hover:border-[#ffe81f] hover:text-[#ffe81f] hover:shadow-gold">
            <link.Icon className="text-xl" aria-hidden="true" />
            {link.name}
          </a>
        ))}
      </div>
    </div>
  );
};

export default Contact;
