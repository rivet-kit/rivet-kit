<script lang="ts">
  import Accordion from "../components/Accordion.svelte";
  import AccordionPanel from "../components/AccordionPanel.svelte";
  import AccordionHeader from "../components/AccordionHeader.svelte";
  import AccordionContent from "../components/AccordionContent.svelte";
  import Tabs from "../components/Tabs.svelte";
  import TabList from "../components/TabList.svelte";
  import Tab from "../components/Tab.svelte";
  import TabPanels from "../components/TabPanels.svelte";
  import TabPanel from "../components/TabPanel.svelte";
</script>

<Accordion>
  <AccordionPanel value="p1">
    <AccordionHeader>Compound Accordion 1</AccordionHeader>
    <AccordionContent>Compound Accordion Body 1</AccordionContent>
  </AccordionPanel>
  <AccordionPanel value="p2">
    <AccordionHeader>Compound Accordion 2</AccordionHeader>
    <AccordionContent>Compound Accordion Body 2</AccordionContent>
  </AccordionPanel>
</Accordion>

<Tabs value="t1">
  <TabList>
    <Tab value="t1">Tab One</Tab>
    <Tab value="t2">Tab Two</Tab>
  </TabList>
  <TabPanels>
    <TabPanel value="t1">Compound Tab Body 1</TabPanel>
    <TabPanel value="t2">Compound Tab Body 2</TabPanel>
  </TabPanels>
</Tabs>
