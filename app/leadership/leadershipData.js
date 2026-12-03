
const vacant = (role, board = "SHPE") => ({
  name: "Vacant",
  role: `${role}  |  ${board}`,
  image: "/placeholder-user.jpg",
  bio: "To be announced",
  board,
});

const leadership = [
  {
    name: "Ruben Marquez",
    role: "President  |  SHPE",
    image: "/headshots/ruben-marquez.jpg",
    bio: "Computer Engineering Junior",
    board: "SHPE",
  },
  {
    name: "Carlos Alvarez",
    role: "Internal Vice President  |  SHPE",
    image: "/headshots/carlos-alvarez.jpeg",
    bio: "Mechanical Engineering Junior",
    board: "SHPE",
  },
  {
    name: "Juan Rodriguez",
    role: "External Vice President  |  SHPE",
    image: "/headshots/juan-rodriguez.jpg",
    bio: "Electrical Engineering Junior",
    board: "SHPE",
  },
  {
    name: "Matias Castellanos",
    role: "Secretary  |  SHPE",
    image: "/headshots/matias-castellano.jpg",
    bio: "Civil Engineering Senior, Spanish Minor",
    board: "SHPE",
  },
  {
    name: "Jesse Figueroa Reyna",
    role: "Director of Events  |  SHPE",
    image: "/headshots/IMG_4897.jpg",
    bio: "Mechanical Engineering Senior",
    board: "SHPE",
  },
  {
    name: "Jocelyn Mendoza",
    role: "Webmaster  |  SHPE",
    image: "/headshots/jocelyn-mendoza.jpg",
    bio: "Computer Science Senior",
    board: "SHPE",
  },
  {
    name: "Jeffery Camacho-Osorio",
    role: "Director of Inter Club Councils  |  SHPE",
    image: "/placeholder-user.jpg",
    bio: "Mechanical Engineering Senior",
    board: "SHPE",
  },
  {
    name: "Alexis E.",
    role: "Director of Funding (Treasurer)  |  SHPE",
    image: "/placeholder-user.jpg",
    bio: "Details to be announced",
    board: "SHPE",
  },
  {
    name: "Melissa",
    role: "Director of Marketing  |  SHPE",
    image: "/placeholder-user.jpg",
    bio: "Details to be announced",
    board: "SHPE",
  },
  vacant("Co-Director of Events"),
  {
    name: "Metzli Gonzalez",
    role: "Director (Co-President)  |  SHPEtinas",
    image: "/headshots/metzli-gonzalez.jpeg",
    bio: "Civil Engineering & General Studio Art Double Major, Chicana/o Studies Minor, Senior",
    board: "SHPEtinas",
  },
  {
    name: "Alexia E.",
    role: "Co-Director  |  SHPEtinas",
    image: "/placeholder-user.jpg",
    bio: "Details to be announced",
    board: "SHPEtinas",
  },
  vacant("Director of Fundraising", "SHPEtinas"),
  vacant("Secretary", "SHPEtinas"),
];
export default leadership;