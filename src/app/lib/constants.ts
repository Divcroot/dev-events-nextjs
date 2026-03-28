export type EventItem = {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventItem[] = [
  {
    title: "React Conf 2024",
    image: "/images/event1.png",
    slug: "react-conf-2024",
    location: "Las Vegas, NV",
    date: "May 15-17, 2024",
    time: "9:00 AM - 6:00 PM"
  },
  {
    title: "JSConf EU 2024",
    image: "/images/event2.png",
    slug: "jsconf-eu-2024",
    location: "Berlin, Germany",
    date: "June 10-12, 2024",
    time: "10:00 AM - 7:00 PM"
  },
  {
    title: "Hack the North",
    image: "/images/event3.png",
    slug: "hack-the-north-2024",
    location: "Waterloo, Canada",
    date: "September 14-15, 2024",
    time: "8:00 AM - 10:00 PM"
  },
  {
    title: "Vue.js London",
    image: "/images/event4.png",
    slug: "vue-js-london-2024",
    location: "London, UK",
    date: "October 5, 2024",
    time: "9:30 AM - 6:30 PM"
  },
  {
    title: "PyCon US 2024",
    image: "/images/event5.png",
    slug: "pycon-us-2024",
    location: "Pittsburgh, PA",
    date: "May 15-23, 2024",
    time: "Various"
  },
  {
    title: "TechCrunch Disrupt",
    image: "/images/event6.png",
    slug: "techcrunch-disrupt-2024",
    location: "San Francisco, CA",
    date: "October 28-30, 2024",
    time: "9:00 AM - 6:00 PM"
  }
];