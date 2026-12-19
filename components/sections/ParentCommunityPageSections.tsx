import Image from "next/image";

import { ColorCardGrid, type ColorCardItem } from "@/components/sections/ColorCardGrid";
import { ImageButtonPostGrid, type ImageButtonPostGridItem } from "@/components/sections/ImageButtonPostGrid";
import { mediaUrl } from "@/lib/media";

const engagementRows: readonly (readonly ColorCardItem[])[] = [
  [
    {
      title: "Parent Education Sessions",
      variant: "red",
      description: "Our Parent Education Sessions, led by our expert faculty, are engaging, interactive, and designed to empower parents with knowledge and skills to support their children’s educational journey. These sessions cover topics such as understanding the International Baccalaureate curriculum, effective parenting strategies, and child development at different stages. These hands-on, informative sessions help parents feel confident in navigating their child’s learning experience at MHIS.",
    },
    {
      title: "Dedicated Parent Space on Campus",
      variant: "green",
      description: "The Gojo, which means The Nest in Amharic, is a dedicated space for our parent community to connect on campus. The space is open to parents throughout the school day, offering wifi connection and a full service cafe which serves breakfast, coffee, juices, and more. This is a place where our PTO also hosts events, including our International Breakfast series, as well as several parent-only fitness classes.",
    },
    {
      title: "Amazing PTO Events",
      variant: "yellow",
      description: "Our PTO hosts amazing events throughout the year. These include Staff Appreciation Day, a fundraiser for student projects, and a series of international breakfasts and afternoon teas to celebrate our diversity. We’re always looking for parent volunteers—even if you can just contribute an hour per year!",
    },
  ],
  [
    {
      title: "Well-being Sessions",
      variant: "green",
      description: "At MHIS, we also value the well-being of our entire community. Our Well-being Sessions promote mental, emotional, and physical health, with offerings such as yoga, mindfulness workshops, and discussions on managing stress and achieving balance. These sessions create space for parents to focus on their own well-being while gaining tools to support their children’s wellness.",
    },
    {
      title: "Support for Student Activities",
      variant: "red",
      description: "Parents are encouraged to support their children’s participation in the wide range of extracurricular activities available at MHIS. From helping at sporting events to providing logistical support for school performances or club events, there are many ways to get involved. Your support can make a real difference in enhancing the student experience.",
    },
    {
      title: "Grade Level Meet-Ups",
      variant: "yellow",
      description: "We also organize Grade Level Meet-Ups, where parents can connect with other families in their child’s grade. These gatherings are informal and give parents a chance to share experiences, ask questions, and build relationships within the school community. It’s a great way to create a support network as your child progresses through their academic journey.",
    },
  ],
  [
    {
      title: "Home Language Program",
      variant: "green",
      description: "Powered by parent volunteers, this language and cultural enrichment program is held on campus after school. This environment enhances our students’ understanding of their home language and culture in a fun and collaborative setting.",
    },
    {
      title: "Parent Ambassador Program",
      variant: "red",
      description: "The Parent Ambassador Program provides an opportunity for parents to serve as liaisons between the school and new families. Parent Ambassadors help new families transition smoothly into the MHIS community by offering guidance, answering questions, and providing a warm welcome. This program strengthens our sense of community and ensures that every family feels connected and supported from the start.",
    },
    {
      title: "Parent Expertise",
      variant: "yellow",
      description: (
        <p>
          Our students can benefit from your range of experience, expertise, and encouragement. The PTO would like to strengthen your connection with students by inviting you to share your skills to enhance our students&apos; school experience. Please review the MHIS PTO{" "}
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSfG1sQWIm00hXvFVGpQLGmSA4ThTNkufGY9f-UrxeUyVVM0MA/viewform" target="_blank" rel="noopener noreferrer">
            Parent Expertise Form
          </a>{" "}
          and consider being a volunteer.
        </p>
      ),
    },
  ],
];

const communityPosts: readonly ImageButtonPostGridItem[] = [
  {
    title: "Why Belonging Matters: Elementary School Edition",
    image: mediaUrl("/images/elementary-students-event.jpg"),
    href: "/connect/news-stories/",
  },
  {
    title: "Why Belonging Matters: High School Edition",
    image: mediaUrl("/images/students-community-heart-activity.jpg"),
    href: "/connect/news-stories/",
  },
  {
    title: "Alumni Spotlight: Sirak Berile - Class of 2014",
    image: mediaUrl("/images/pyp8-graduates-group-0986.jpg"),
    href: "/connect/news-stories/",
  },
];

export function ParentCommunityIntro() {
  return (
    <section className="parent-community-intro mx-auto w-[min(calc(100%-40px),1180px)]" aria-labelledby="parent-community-intro-title">
      <h2 id="parent-community-intro-title" className="sr-only">Parent partnership at MHIS</h2>
      <p>At MHIS, we believe that a strong partnership between school and home is essential for student success. That&apos;s why we offer numerous opportunities for parents to engage in the school community. Whether you have time to volunteer regularly or can only attend specific events, your involvement makes a meaningful impact.</p>
      <p>One of the key partnerships is with our Parent Teacher Organization, or PTO. We invite all MHIS parents to get involved with the school and community through volunteering, events, communication, and support.</p>
      <p>Scroll down to see more information about how we partner with parents to support academics, activities, and community-building.</p>
    </section>
  );
}

export function ParentCommunityRule() {
  return <div className="parent-community-rule mx-auto w-[min(calc(100%-40px),1180px)]" aria-hidden="true"><span className="horizontal-rule-green">&nbsp;</span></div>;
}

export function ParentCommunityPtoWelcome() {
  return (
    <section className="parent-community-pto mx-auto w-[min(calc(100%-40px),1180px)]" aria-labelledby="parent-community-pto-title">
      <div className="parent-community-pto__copy">
        <h2 id="parent-community-pto-title">Welcome to the PTO!</h2>
        <p>The Parent Teacher Organization has a mission to meet the diverse needs of students, parents and teachers, to promote a cohesive community, and to support a quality education program.</p>
        <p>We seek to accomplish this mission by:</p>
        <ol>
          <li>Support/facilitate a cooperative relationship and enhance two-way communication between the school and the MHIS Community, including parents, teachers and students and the Board of Governors.</li>
          <li>Increase community involvement that supports the MHIS Mission and Vision and student learning.</li>
          <li>Manage or facilitate activities and special events that support and enhance the sense of community at MHIS for parents, teachers and students.</li>
          <li>Support students and student-led projects with volunteers, expertise and fundraising.</li>
        </ol>
      </div>
      <figure className="parent-community-pto__media">
        <Image src={mediaUrl("/images/elementary-students-play-area.jpg")} alt="MHIS parents and students connecting through school life" fill sizes="(min-width: 751px) 50vw, 100vw" className="object-cover object-center" />
      </figure>
    </section>
  );
}

export function ParentCommunityQuote() {
  return (
    <section className="parent-community-quote mx-auto w-[min(calc(100%-40px),1180px)]" aria-label="Parent community perspective">
      <figure className="parent-community-quote__portrait">
        <Image src={mediaUrl("/images/early-years-group-activity.jpg")} alt="MHIS community members together" fill sizes="(min-width: 751px) 50vw, 100vw" className="object-cover object-center" />
      </figure>
      <div className="parent-community-quote__content">
        <blockquote>
          <p>&quot;We believe our diversity makes us stronger as a community and that strong parent engagement creates a better school experience for our children. We aim to ensure that MHIS families get to know each other and that we grow together as a community for us and our children.&quot;</p>
          <cite><strong>Mesrak Netsanet</strong> PTO Chair</cite>
        </blockquote>
        <figure className="parent-community-quote__feature">
          <Image src={mediaUrl("/images/school-community-event.jpg")} alt="MHIS families participating in a community event" fill sizes="(min-width: 751px) 50vw, 100vw" className="object-cover object-center" />
        </figure>
      </div>
    </section>
  );
}

export function ParentCommunityEngagement() {
  return (
    <div className="parent-community-engagement">
      {engagementRows.map((items, index) => (
        <ColorCardGrid
          key={`parent-engagement-row-${index}`}
          title=""
          id={`parent-engagement-row-${index}`}
          items={items}
          showHeading={false}
          className="parent-community-card-row"
        />
      ))}
    </div>
  );
}

export function ParentCommunityStories() {
  return (
    <ImageButtonPostGrid
      title="Community Events and Happenings"
      titleId="parent-community-stories-title"
      items={communityPosts}
      moreHref="/connect/news-stories/"
      className="parent-community-stories"
    />
  );
}
