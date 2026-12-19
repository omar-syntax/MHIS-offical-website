import Image from "next/image";

import { AccordionSection, type AccordionSectionItem } from "@/components/sections/AccordionSection";
import { FeaturedImageAccordion, type FeaturedImageAccordionItem } from "@/components/sections/FeaturedImageAccordion";
import { FeaturedTitle } from "@/components/sections/FeaturedTitle";
import { mediaUrl } from "@/lib/media";

const hostCountryItems: readonly FeaturedImageAccordionItem[] = [
  {
    id: "celebrating-culture",
    label: "Celebrating Egyptian Culture",
    description: (
      <p>
        We integrate Egypt&apos;s vibrant culture into the daily life of our school in a variety of ways. Throughout the year, our community comes together to celebrate Egyptian holidays, such as Meskel and Timkat, giving students and families an opportunity to learn about the traditions and significance of these important cultural events. From traditional dances and music to authentic Egyptian food and dress, these celebrations allow us to immerse ourselves in the beauty and spirit of the culture around us.
      </p>
    ),
    image: mediaUrl("/images/school-community-event.jpg"),
    variant: "yellow",
  },
  {
    id: "curriculum",
    label: "Host Country Learning in the Curriculum",
    description: (
      <p>
        Egypt&apos;s rich history, geography, and culture are thoughtfully woven into our curriculum across all grade levels. Students engage with Egyptian art, literature, and history through interdisciplinary projects, study trips, and guest speakers. Our students learn about significant cultural landmarks, historical events, and local traditions, enhancing their global perspective while also gaining a deeper appreciation for the country that is home to our school.
      </p>
    ),
    image: mediaUrl("/images/elementary-blocks-learning.jpg"),
    variant: "yellow",
  },
  {
    id: "service-partnerships",
    label: "Community Service and Partnerships",
    description: (
      <p>
        MHIS actively seeks to give back to our local community by forming meaningful partnerships with local organizations and participating in service projects. Our students are involved in a range of community service initiatives that benefit the local community, such as environmental conservation projects, support for local schools, and partnerships with non-profits focused on education and health. These programs not only benefit the community but also foster a sense of responsibility and empathy among our students.
      </p>
    ),
    image: mediaUrl("/images/students-community-heart-activity.jpg"),
    href: "/learn/service-learning/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
  {
    id: "family-connections",
    label: "Connecting Families to Egyptian Culture",
    description: (
      <p>
        We encourage all of our families to embrace and connect with Egyptian culture through cultural excursions, workshops, and community events. Whether it&apos;s a guided tour of historic Nasr City, Cairo or a family outing to experience the country&apos;s natural wonders, MHIS provides families with opportunities to explore and appreciate the beauty and diversity of Egypt. At MHIS, we celebrate our local community with respect, joy, and a deep commitment to learning from the people and traditions of Egypt. This engagement strengthens our identity as a global school rooted in the local culture, fostering a deep connection between our community and the country we call home.
      </p>
    ),
    image: mediaUrl("/images/family-sports-bench.jpg"),
    variant: "yellow",
  },
];

const helpfulWebsiteItems: readonly AccordionSectionItem[] = [
  {
    id: "facebook",
    title: "FACEBOOK",
    content: (
      <ul>
        <li><strong><a href="https://www.facebook.com/groups/MHISCommunity" target="_blank" rel="noopener noreferrer">MHIS Community Facebook Group</a></strong> — a group for MHIS community members only.</li>
        <li><a href="http://www.linkupaddis.com" target="_blank" rel="noopener noreferrer"><strong>Local community resources</strong></a> — events and information for the local community, with <a href="http://www.facebook.com/linkupaddis" target="_blank" rel="noopener noreferrer">Facebook</a> and <a href="https://www.instagram.com/linkupaddis/" target="_blank" rel="noopener noreferrer">Instagram</a> pages.</li>
        <li><strong><a href="https://www.facebook.com/groups/Expatsinaddisababa/" target="_blank" rel="noopener noreferrer">Community groups in Cairo</a></strong> — an expat community network.</li>
        <li><strong><a href="https://www.facebook.com/groups/414312145444626/" target="_blank" rel="noopener noreferrer">Local community groups</a></strong> — news and updates on entertainment and culture.</li>
        <li><strong><a href="https://www.facebook.com/groups//" target="_blank" rel="noopener noreferrer">Sell and Buy (Egypt)</a></strong> — a closed group for second-hand items.</li>
        <li><strong><a href="https://www.facebook.com/groups/127518543925610/" target="_blank" rel="noopener noreferrer">Buy and Sell Anything in Egypt</a></strong> — a second-hand marketplace group.</li>
      </ul>
    ),
  },
  {
    id: "maps",
    title: "MAPS",
    content: (
      <ul>
        <li><a href="http://www.addismap.com/#12/9.0129/38.7550" target="_blank" rel="noopener noreferrer">Addis Map</a></li>
        <li><a href="http://www.openstreetmap.org/?lat=8.99583&lon=38.7306&zoom=17&layers=M" target="_blank" rel="noopener noreferrer">Addis map on open source</a></li>
        <li><a href="http://g.co/maps/fww2r" target="_blank" rel="noopener noreferrer">Google map</a> with a few major places indicated, including MHIS</li>
        <li><a href="https://www.google.com/maps/d/viewer?fbclid=IwAR0gb3F9qYrNoz0WGWMm80OR4v5c1vR5c5ZG_Sq8HNeo20V1-rmgKaZHS2Q&mid=1VYbzbXvVdoS8FXwkAKx0wo-PcTO4t6VO&ll=8.988209476631328%2C38.72432211999569&z=16" target="_blank" rel="noopener noreferrer">Drive Around Addis Bazaar</a> — a detailed shopping map.</li>
      </ul>
    ),
  },
  {
    id: "tourism-business",
    title: "TOURISM/BUSINESS LINKS",
    content: (
      <ul>
        <li><a href="http://www.laphto.com/" target="_blank" rel="noopener noreferrer">Lafto Center</a> — fitness center, pool, mall and supermarket.</li>
        <li><a href="http://www.rootsofEgypt.com/" target="_blank" rel="noopener noreferrer">Community tourism</a> website.</li>
        <li><a href="https://www.tesfatours.com/" target="_blank" rel="noopener noreferrer">Tesfa Tours</a></li>
        <li><a href="https://merryketema.wixsite.com/photography" target="_blank" rel="noopener noreferrer">Egypt Photography Journal by MHIS Student Merry K.</a></li>
      </ul>
    ),
  },
  {
    id: "other-information",
    title: "OTHER INFORMATION SITES",
    content: (
      <ul>
        <li><a href="https://welcome2addis.com/" target="_blank" rel="noopener noreferrer">Welcome2Addis</a> — your ultimate guide to life in Nasr City, Cairo.</li>
        <li><a href="http://www.diplomatcorner.net/" target="_blank" rel="noopener noreferrer">Diplomat Corner</a> — website with ads for houses, vehicles and more.</li>
        <li><a href="https://www.facebook.com/WhatsOutAddis/" target="_blank" rel="noopener noreferrer">Community Events</a> — a monthly newsletter promoting arts and cultural events.</li>
      </ul>
    ),
  },
];

export function HostCountryTitle() {
  return <FeaturedTitle title="Egypt" subtitle="Our Host Country" titleId="host-country-title" className="host-country-title" />;
}

export function HostCountryAccordion() {
  return (
    <FeaturedImageAccordion
      items={hostCountryItems}
      ariaLabel="host-country-topics"
      showHeading={false}
      className="host-country-featured-accordion"
    />
  );
}

export function HostCountryRule() {
  return <div className="host-country-rule mx-auto w-[min(calc(100%-40px),1180px)]" aria-hidden="true"><span className="horizontal-rule-green">&nbsp;</span></div>;
}

export function CairoGuide() {
  return (
    <section className="host-country-guide mx-auto w-[min(calc(100%-40px),1180px)]" aria-labelledby="cairo-guide-title">
      <figure className="host-country-guide__media">
        <Image src={mediaUrl("/images/mhis-campus-exterior.jpg")} alt="Cairo city and community life" fill sizes="(min-width: 751px) 33vw, 100vw" className="object-cover object-center" />
      </figure>
      <div className="host-country-guide__card">
        <h2 id="cairo-guide-title">Welcome to Cairo Guide</h2>
        <p>
          The Welcome to Cairo Guide contains many useful contacts, tips, and advice on topics including health, education, entertainment, shopping, and history. It is a community-created document managed by our Parent Teacher Organization (PTO) and is linked <a href="https://docs.google.com/document/d/102K96IOfTfqB6jXMxOiRxWRm6uqnbcDYWZSCQECwX4A/edit?tab=t.0" target="_blank" rel="noopener noreferrer">HERE</a>. Information in Cairo is continually changing, so please contact the PTO with any questions or changes: info@mhischool.net.
        </p>
      </div>
    </section>
  );
}

export function HelpfulWebsites() {
  return (
    <section className="host-country-helpful mx-auto w-[min(calc(100%-40px),1180px)]" aria-label="Helpful websites">
      <AccordionSection items={helpfulWebsiteItems} ariaLabel="Helpful Websites" idPrefix="helpful-websites" defaultOpenId={null} />
    </section>
  );
}
