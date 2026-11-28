import Section1 from "./components/section1/Section1.jsx";
import Section2 from "./components/section2/Section2.jsx";

const App = () => {
 const users = [
  {
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=687",
    intro: "",
    tag: "Satisfied",
  },
  {
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=687",
    intro: "",
    tag: "Underserved",
  },
  {
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=687",
    intro: "",
    tag: "Underbanked",
  },
  {
    img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=687",
    intro: "",
    tag: "Premium",
  },
  {
    img: "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=687",
    intro: "",
    tag: "Verified",
  },
  {
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=687",
    intro: "",
    tag: "New User",
  },
  {
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=687",
    intro: "",
    tag: "Active",
  },
  {
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=687",
    intro: "",
    tag: "Loyal",
  },
  {
    img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=687",
    intro: "",
    tag: "Regular",
  },
  {
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=687",
    intro: "",
    tag: "Trusted",
  },
];
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  );
};

export default App;
