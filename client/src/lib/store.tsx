import EditNoteSharpIcon from '@mui/icons-material/EditNoteSharp';
import BoltSharpIcon from '@mui/icons-material/BoltSharp';
import BorderStyleRoundedIcon from '@mui/icons-material/BorderStyleRounded';
import LocalMoviesRoundedIcon from '@mui/icons-material/LocalMoviesRounded';
import { CardItem } from './atom';

export const cartdetails: CardItem[] = [
  {
    icon: <EditNoteSharpIcon fontSize={"large"}/>, 
    title: "Functionality of the pcbs",
    id: 0
  },
  {
    icon: <BoltSharpIcon fontSize={"large"}/>,
    title: "Power requirements?",
    id: 1
  },
  { 
    icon: <BorderStyleRoundedIcon fontSize={"large"} className="transform rotate-270 "/>, 
    title: "Any size constraints?",
    id: 2
  },
  { 
    icon: <LocalMoviesRoundedIcon fontSize={"large"} />, 
    title: "interface with other hardware?",
    id: 3
  },
];

export const suggestions = [
        {suggest : "Requirement"},
        {suggest : "Schematic"},
        {suggest : "PCB Layout"},
        {suggest : "Simulation"},
        {suggest : "Design Review"},
        {suggest : "Gerber Generation"},
    ]


export const storeCard = [
      {
        title: "PCB Fabrication",
        price: "₹5000",
      },
        {
        title: "Print my PCB",
        price: "₹3000",
      },
        {
        title: "PCB Printin",
        price: "₹9000",
      },
        {
        title: "PCB Print",
        price: "₹5000",
      },
        {
        title: "Print PCB",
        price: "₹2000",
      },
       {
        title: "Fast PCB",
        price: "₹8000",
      },
       {
        title: "PCB Print",
        price: "₹5000",
      },
        {
        title: "Print PCB",
        price: "₹2000",
      },
       {
        title: "Fast PCB",
        price: "₹8000",
      },

]