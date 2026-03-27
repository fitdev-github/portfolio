import React, { useContext } from "react";
import About from "../components/Home/About";
import Education from "../components/Home/Education";
import Experience from "../components/Home/Experience";
import Introduction from "../components/Home/Intoduction";
import Skill from "../components/Home/Skill";
import { LayoutContext } from "../components/Layouts";
import ShowCase from "../components/Home/ShowCase";
import { performRequest } from "../utils/datocms";

export default function Home(props) {
  const { scroll, translate } = useContext(LayoutContext);
  const { introduction, about, allSkills, allExperiences, allShowcases } =
    props.data;

  const showcase = allShowcases.map((item) => {
    return {
      ...item,
      thumbnail: item.thumbnail.url,
    };
  });

  return (
    <div className="bg-[#0a0a0a] h-full text-dark-900 dark:text-white">
      <div id="home">
        <Introduction
          data={introduction}
          translate={translate}
          email={about.email}
          phone={about.phone}
        />
      </div>
      <div id="about">
        <About data={about} translate={translate} />
      </div>
      <div id="stack">
        <Skill data={allSkills} translate={translate} />
      </div>
      <div id="experience">
        <Experience data={allExperiences} />
      </div>
      <div id="education">
        <Education />
      </div>
      <div id="showcase">
        <ShowCase data={showcase} />
      </div>
    </div>
  );
}

export async function getServerSideProps({ locale }) {
  const PAGE_CONTENT_QUERY = `
  {
    introduction(locale: ${locale}) {
      profile {
        url
      }
      name
      description
      resumeCv {
        url
      }
    }
    about(locale: ${locale}) {
      profile {
        url
      }
      description
      name
      sex
      age
      phone
      email
      address
    }
    allSkills(orderBy: _createdAt_ASC) {
      stack
      description
      priority
      score
      icon {
        url
      }
    }
    allExperiences(locale: ${locale}, orderBy: order_ASC) {
      role
      startDate
      endDate
      stillWorkingHere
      company
      location
      details
    }
    allShowcases(locale: ${locale}) {
      id
      name
      content
      thumbnail {
        url
      }
      stacks
      url
      category
      images{
      url
      }
    }
  }
  `;
  const { data } = await performRequest({ query: PAGE_CONTENT_QUERY });
  return { props: { data } };
}
