import React from "react";
import Badge from "./companent/Badge";
import Navbar from "./companent/Navbar";
import Base from "./companent/Base";
import Main from "./companent/Main";
import Described from "./companent/Described";
import Striped from "./companent/Striped";
import Grouped from "./companent/Grouped";
import Upload from "./companent/Upload";
import Accordion from "./companent/Accordion";
import Group from "./companent/Group";
import AccordionMenus from "./companent/AccordionMenus";
import Notes from "./companent/Notes";
import Sticky from "./companent/Sticky";

export default function App() {
  return (
    <div className="w-300 mx-auto py-10 pt-10 flex flex-col gap-15">
      <Badge />
      <Navbar />
      <Base />
      <Main />
      <Described />
      <Striped />
      <Grouped />
      <Upload />
      <Accordion />
      <Group />
      <AccordionMenus />
      <Notes />
      <Sticky />
    </div>
  );
}
