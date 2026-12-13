import React from "react";

import devpost from "../images/devpost.png";
import github from "../images/github.png";
import linkedin from "../images/linkedin.png";

import Image from "../components/image";
import Layout from "../components/layout";
import Avatar from "../components/avatar";
import SEO from "../components/seo";

const socialLinks = [
  {
    name: github,
    url: "https://github.com/selinahsu",
  },
  {
    name: devpost,
    url: "https://devpost.com/selenium",
  },
  {
    name: linkedin,
    url: "https://www.linkedin.com/in/selenium-hsu",
  },
];

const workXP = [
  {
    title: "Application Engineer",
    description:
      "I joined the Cadence new college graduate rotational program, where I completed two 6-month rotations on different teams. My first rotation was on a digital implementation team, where I worked on physical design flows using Cadence Flowtool and Innovus. My second rotation was on a verification team, where I developed a UVM testbench based off existing directed tests. After the rotations, I joined the verification team full-time.",
    image: "cadence_square.png",
    linkName: "Cadence Design Systems",
    link: "https://www.cadence.com",
    tags: ["SystemVerilog", "UVM", "Xcelium", "Tcl", "Python"],
  },
  {
    title: "Hardware Software Integration Engineer",
    description:
      "I worked on a team responsible for the integration of hardware subsystems on the Zoox vehicle platform. I worked cross-functionally with ECU development teams to build the initial prototype of an end-of-line firmware flashing station. ",
    image: "zoox.jpg",
    linkName: "Zoox",
    link: "https://www.zoox.com",
    tags: ["Python", "Bash"],
  },
  {
    title: "Silicon and Systems Validation Engineer",
    description:
      "I ran power experiments to ensure the performance and reliability of binned silicon lots. I also built automation tools to execute high-volume post-silicon validation tests for custom SoCs.",
    image: "Tesla_T.png",
    linkName: "Tesla",
    link: "https://www.tesla.com",
    tags: ["Python", "Bash"],
  },
  {
    title: "Firmware Developer",
    description:
      "I worked with STM32 microcontroller-based systems and tested peripherals such as Bluetooth and CAN. I also wrote technical documentation, and designed Python and bash scripts to automate firmware validation. ",
    image: "curiato.png",
    linkName: "Curiato (Startup)",
    link: "https://www.linkedin.com/company/curiato",
    tags: ["C", "Python", "Bash"],
  },
  {
    title: "Full Stack Developer",
    description:
      "I made a number of codebase improvements and created REST API endpoints in Django to support new features. I also spent some time exploring ways to implement CI/CD for the company and learning how to Dockerize our application.",
    image: "veerai.jpg",
    linkName: "Veer AI (Startup)",
    link: "https://www.linkedin.com/company/veer-ai",
    tags: ["Python", "Django", "Javascript", "React"],
  },
  {
    title: "Software Developer",
    description:
      "I developed cross-platform iOS/Android mobile apps using Flutter and Dart. I also collaborated with UI/UX designers to prototype an app to help students understand and manage their credit score. ",
    image: "td.png",
    linkName: "TD Labs",
    link: "https://medium.com/td-lab",
    tags: ["Flutter", "Dart", "Firebase", "Vue.js"],
  },
];

const IndexPage = () => (
  <Layout>
    <SEO title="Home" />
    <div className="flex flex-wrap justify-between my-10">
      <div className="sm:w-3/12 my-auto">
        <Avatar className="avatar" />
      </div>
      <div className="w-full sm:w-8/12 my-auto">
        <h1 className="text-700">Hi there! I'm Selina. </h1>
        <p className="text-lg">
          I'm currently working in the Bay Area as a DV application engineer at
          Cadence. Before that, I graduated from the University of Waterloo with a
          bachelor's degree in mechatronics engineering.
        </p>
        {socialLinks.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noreferrer"
          >
            <img
              className="social-icons"
              src={link.name}
              align="left"
              alt="media link"
            />
          </a>
        ))}
      </div>
    </div>

    <h2>Experience Overview</h2>
    <p></p>

    {workXP.map((project, index) => (
      <div
        key={index}
        className="flex flex-wrap mb-6"
        style={{ minHeight: "1em" }}
      >
        <div className="w-1/12 md:w-1/12 pr-3 mb-3">
          <Image alt={project.title} filename={project.image} />
        </div>
        <div className="w-full md:w-10/12">
          <h3>
            {project.title}
            {workXP[index].tags.map((tag, tagIndex) => (
              <span
                key={tagIndex}
                className="text-sm font-medium bg-blue-100 ml-2 mb-2 py-1 px-2 rounded text-blue-500 align-middle"
              >
                {tag}
              </span>
            ))}
          </h3>

          <a
            style={{ fontStyle: "italic" }}
            href={project.link}
            target="_blank"
            rel="noreferrer"
          >
            {project.linkName}
          </a>
          <p className="mt-2">{project.description}</p>
        </div>
      </div>
    ))}

    <br />

    <p style={{ color: "grey" }}>
      <i>
        This website is a work in progress, made using{" "}
        <a href="https://vitejs.dev/" target="_blank" rel="noreferrer">
          Vite,{" "}
        </a>
        <a href="https://react.dev/" target="_blank" rel="noreferrer">
          React,{" "}
        </a>
        and{" "}
        <a href="https://tailwindcss.com/" target="_blank" rel="noreferrer">
          Tailwind CSS.
        </a>
      </i>
    </p>
  </Layout>
);

export default IndexPage;
