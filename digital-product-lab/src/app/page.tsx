import Image from "next/image";
import styles from "./page.module.css";
import { Container, SimpleGrid, Button } from "@mantine/core";

export default function Home() {
  return (
    <div className="home">
      <Container>
        <SimpleGrid cols={3} spacing="xs" verticalSpacing="xl">
          <div>1</div>
          <div>
            <Button>click me</Button>
          </div>
          <div>
            <Button>click me</Button>
          </div>
          <div>4</div>
          <div>5</div>
        </SimpleGrid>
      </Container>
    </div>
  );
}
