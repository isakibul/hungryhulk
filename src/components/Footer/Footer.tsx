import React from "react";
import { IoIosArrowRoundForward } from "react-icons/io";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { services, quickLinks, about, helps } from "./footerData";

interface SocialIcon {
  id: number;
  icon: React.JSX.Element;
  title: string;
  link: string;
}

const socialIcons: SocialIcon[] = [
  { id: 1, icon: <FaFacebookF />, title: "Facebook", link: "https://www.facebook.com" },
  { id: 2, icon: <FaInstagram />, title: "Instagram", link: "https://www.instagram.com" },
  { id: 3, icon: <FaTwitter />, title: "Twitter", link: "https://twitter.com" },
  { id: 4, icon: <FaYoutube />, title: "Youtube", link: "https://youtube.com" },
];

const Footer = (): React.JSX.Element => {
  return (
    <div className="bg-stone">
      <div className="py-14 ml-4 md:mx-20 font-rubik">
        <img src="/assets/images/site-logo.png" alt="logo" className="w-40 mb-2" />

        <hr className="border-gray mb-12" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <div className="mb-6">
            <p className="font-righteous text-2xl">
              Subscribe Our <br /> Newsletter
            </p>
            <div className="my-3">
              <div className="flex items-center">
                <input
                  className="bg-stone border-b border-black p-1 focus:outline-none w-3/5"
                  type="text"
                  placeholder="Enter your email"
                />
                <button className="ml-3 text-3xl bg-yellow border border-black rounded-full p-1 hover:border-white text-amber">
                  <IoIosArrowRoundForward />
                </button>
              </div>
              <div className="mt-4 flex gap-4">
                {socialIcons.map((icon) => (
                  <a key={icon.id} href={icon.link} target="_blank" rel="noreferrer">
                    <button
                      className="p-2.5 text-xl text-amber border border-black rounded-full hover:bg-yellow hover:border-white ease-in duration-300"
                      title={icon.title}
                    >
                      {icon.icon}
                    </button>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-6 xl:ml-20">
            <p className="font-righteous text-2xl mb-3">Service</p>
            <div className="flex flex-col gap-2">
              {services.map((service, idx) => (
                <a className="cursor-pointer text-gray hover:text-black hover:underline" key={idx} href="#">
                  {service.title}
                </a>
              ))}
            </div>
          </div>

          <div className="mb-6 xl:ml-20">
            <p className="font-righteous text-2xl mb-3">Quick Links</p>
            <div className="flex flex-col">
              {quickLinks.map((link, idx) => (
                <a className="cursor-pointer text-gray hover:text-black hover:underline" key={idx} href="#">
                  {link.title}
                </a>
              ))}
            </div>
          </div>

          <div className="mb-6 xl:ml-20">
            <p className="font-righteous text-2xl mb-3">About</p>
            <div className="flex flex-col">
              {about.map((item, idx) => (
                <a className="cursor-pointer text-gray hover:text-black hover:underline" key={idx} href="#">
                  {item.title}
                </a>
              ))}
            </div>
          </div>

          <div className="mb-6 xl:ml-20">
            <p className="font-righteous text-2xl mb-3">Help</p>
            <div className="flex flex-col">
              {helps.map((help, idx) => (
                <a className="cursor-pointer text-gray hover:text-black hover:underline" key={idx} href="#">
                  {help.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
