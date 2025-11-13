// import Image from "next/image";
import styles from "./page.module.css";
import { BarChart, DonutChart } from "@mantine/charts";
import { data } from "./data";
import "@mantine/core/styles.css";
// ‼️ import charts styles after core package styles
import "@mantine/charts/styles.css";
import glassCard from "../../image/glass-card.jpeg";

import {
  Container,
  SimpleGrid,
  Button,
  Flex,
  Text,
  Card,
  Group,
  Badge,
  Box,
  Center,
  Table,
  AppShell,
  RingProgress,
  ThemeIcon,
  Paper,
  Image,
  NativeSelect,
} from "@mantine/core";
import { LineChart } from "@mantine/charts";

import {
  IconUserFilled,
  IconChartColumn,
  IconUserCircle,
  IconFingerprint,
  IconVectorSpline,
  IconCoinFilled,
  IconUsers,
  IconEaseOut,
  IconCheck,
  IconChevronDown,
} from "@tabler/icons-react";

export default function Home() {
  return (
    <>
      <Flex style={{ marginTop: "3%", paddingLeft: "2%" }}>
        {" "}
        <Paper radius={10} withBorder h={109} w={280} p={10}>
          <Text fw={500}>Spent this month</Text>

          <Flex justify="space-between">
            <Text fw={900} style={{ paddingRight: "3%", fontSize: "30px" }}>
              $682.5
            </Text>

            <IconChartColumn />
          </Flex>
        </Paper>
        <Paper radius={10} withBorder p={10} ml={30} h={109} w={280}>
          {/* <ThemeIcon radius="xl" size="xl" color="rgba(54, 63, 245, 6)"> */}
          <IconUsers
            style={{
              marginTop: 15,
              float: "left",
              width: "30%",
              height: "70%",
            }}
          />
          {/* </ThemeIcon> */}
          <Text fw={500} style={{ marginTop: 15 }}>
            New Client
          </Text>
          <Text fw={700} style={{ fontSize: "20px" }}>
            $350.40
          </Text>
          <IconEaseOut
            style={{
              color: "teal",
              float: "right",
              paddingRight: "3%",
            }}
          />
        </Paper>
        {/* <Paper radius={10} withBorder p={10} ml={30} h={109} w={280}>
          <ThemeIcon radius="xl" size="xl" color="teal" my={15}>
            <IconUsers
              style={{
                float: "left",
                width: "70%",
                height: "70%",
              }}
            />
          </ThemeIcon>{" "}
          <Flex
            align="center"
            w={120}
            direction="column"
            h={70}
            mx={50}
            my={10}
            // style={{ border: "1px solid #000" }}
          >
            <Text fw={500}>New Client</Text>
            <Text fw={900} style={{ fontSize: "30px" }}>
              $382
            </Text>
          </Flex>
          <Flex>
            <IconEaseOut
              style={{
                color: "teal",
                // float: "right",
                paddingRight: "3%",
              }}
            />
          </Flex>
        </Paper> */}
        <Paper radius={10} withBorder p={10} ml={30} h={109} w={280}>
          <IconCoinFilled
            style={{
              marginTop: 15,
              float: "left",
              width: "30%",
              height: "70%",
            }}
          />
          <Text fw={500} style={{ marginTop: 15 }}>
            Earnings
          </Text>
          <Text fw={700} style={{ fontSize: "20px" }}>
            $350.40
          </Text>
        </Paper>
        <Paper
          radius={10}
          withBorder
          h={109}
          w={280}
          px={15}
          py={15}
          ml={30}
          bg={"teal"}
        >
          <Text fw={500} c={"#fff"}>
            Activity
          </Text>

          <Flex justify="space-between">
            <Text
              fw={600}
              style={{ paddingRight: "3%", fontSize: "30px", color: "#fff" }}
            >
              $540.50
            </Text>

            <IconEaseOut />
          </Flex>
        </Paper>
      </Flex>

      {/* secound flex */}
      <Flex mt={"3%"}>
        <Paper radius={10} withBorder p={10} ml={30} w={583} bg={"#f4f4f4"}>
          <Flex direction="row">
            <Text fw={900}>Balance</Text>{" "}
            <ThemeIcon radius="xl" size="xs" bg={"teal"} mx={5} my={5}>
              {" "}
              <IconCheck />
            </ThemeIcon>
            <Text c={"teal"}> on track</Text>
            <Flex
              justify="flex-end "
              style={{ marginLeft: "auto", marginBottom: "40px" }}
            >
              <NativeSelect
                rightSection={<IconChevronDown size={10} />}
                // label="Right section"
                data={[
                  "Monthly",
                  "January",
                  "February",
                  "March",
                  "April",
                  "May",
                  "June",
                  "July",
                  "August",
                  "September",
                  "October",
                  "November",
                  "December",
                ]}
                mt="md"
              />
            </Flex>
          </Flex>

          <Flex>
            <Card
              radius={10}
              withBorder
              p={10}
              mb={50}
              ml={30}
              w={229}
              h={88}
              bg={"#fff"}
              style={{
                border: "1px solid black",
                boxShadow: "5px 5px 5px #000",
              }}
            >
              {" "}
              <Text c="grey">Saves</Text>
              <Text fw={900}>382.45%</Text>
              <Badge color="green" ml={50}>
                +2.45%
              </Badge>
            </Card>
            <Card
              radius={10}
              withBorder
              p={10}
              ml={30}
              w={229}
              h={88}
              style={{
                border: "1px solid black",
                boxShadow: "5px 5px 5px #000",
              }}
            >
              {" "}
              <Text c="grey">Balances</Text>
              <Text fw={900}>382.45%</Text>
              <Badge color="maroon" ml={50} mb={10}>
                -4.75%
              </Badge>
            </Card>
          </Flex>
        </Paper>
        <Box>
          <Paper
            radius={10}
            withBorder
            p={10}
            ml={30}
            w={280}
            h={275}
            bg={"#f4f4f4"}
          >
            <Box style={{ height: "50%", width: "80%" }}>
              {" "}
              <Text fw={900} fz={20}>
                Earnings
              </Text>
              <Text c="dimmed">Total Expense</Text>
              <Text fw={1000} c={"teal"} fz={25}>
                $6780.50
              </Text>
              <Text c="dimmed">Profit is 34% more than last month</Text>
            </Box>
            <Flex align="center" ml={30} mt={30}>
              {" "}
              <DonutChart data={data} startAngle={180} endAngle={0} />
            </Flex>
          </Paper>

          {/* <Text style={{ fontSize: "20px", fontWeight: 900 }}>80%</Text> */}
        </Box>
        {/* <Paper radius={10} withBorder p={10} ml={30} w={280} h={275} flex={1} fd="column"  ></Paper> */}

        <Paper
          radius={10}
          withBorder
          p={10}
          ml={30}
          h={282}
          w={280}
          bg={"#f4f4f4"}
        >
          <Flex align="center" justify={"center"} pt={20}>
            <IconUserFilled />
          </Flex>

          <Flex
            justify={"center"}
            align="center"
            direction="column"
            style={{
              // border: "1px solid black",
              width: "90%",
              marginTop: "30%",
              marginLeft: "5%",
            }}
          >
            <Text fw={900} fz={20}>
              Faridat Edun
            </Text>
            <Text>ajibolafareedah02@gmail.com</Text>
          </Flex>
          <Flex
            gap={20}
            align="center"
            justify={"space-between"}
            style={{
              // border: "1px solid black",
              width: "90%",
              marginTop: "10%",
              marginLeft: "5%",
            }}
          >
            <Text fw={100}>Project</Text>
            <Text fw={100}>Followers</Text>
            <Text fw={100}>Following</Text>
          </Flex>
          <Flex gap={20} align="column" justify={"space-between"}>
            <Text fw={1000}>26</Text>
            <Text fw={1000}>356</Text>
            <Text fw={900}>68</Text>
          </Flex>
          {/* <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Project</Table.Th>
                <Table.Th>Followers</Table.Th>
                <Table.Th>Following</Table.Th>
              </Table.Tr>
            </Table.Thead>
          </Table> */}
        </Paper>
      </Flex>

      <SimpleGrid cols={3} spacing="sm" verticalSpacing="xl">
        <Paper radius={10} withBorder p={10} ml={30} w={583} mt={30}>
          <Flex
            direction="column"
            style={{
              // border: "1px solid black",
              width: "50%",
              float: "left",
              gap: "20%",
            }}
          >
            <Text
              style={{
                fontWeight: 900,
                fontSize: "24px",
                // border: "1px solid black",
                height: "50%",
                width: "80%",
                marginLeft: "5%",
              }}
            >
              Available Credit Card in Wallet
            </Text>
            <Text
              style={{
                color: "gray",
                fontSize: "14px",

                padding: "5%",
              }}
            >
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt
              laudantium sequi dolor dignissimos cum quia enim alias rem dicta
              voluptatum!
            </Text>

            <Button
              w={150}
              ml={20}
              variant="gradient"
              gradient={{ from: "teal", to: "teal", deg: 360 }}
            >
              Add New Card +
            </Button>
          </Flex>
          <Image
            radius="md"
            h={200}
            w="auto"
            fit="contain"
            src={glassCard.src}
          />
        </Paper>
        <Paper radius={10} withBorder p={10} ml={160} w={280} h={275} mt={30}>
          <Text fw={900} pt={20} px={20}>
            {" "}
            Your Transfers
          </Text>
          <div style={{ marginTop: "10px", marginLeft: "3%" }}>
            <Text style={{ marginTop: "5%", fontWeight: 600 }}>
              From Anna Jones
            </Text>
            <small style={{ color: "gray" }}>Today, 14:30</small>{" "}
            <Badge color="green" ml={50}>
              {" "}
              +2.45%
            </Badge>
            <Text style={{ marginTop: "5%", fontWeight: 600 }}>
              To Calos Brown III
            </Text>
            <small style={{ color: "gray" }}>Today, 14:30</small>{" "}
            <Badge color="maroon" ml={50}>
              -4.75%
            </Badge>
            <Text style={{ marginTop: "5%", fontWeight: 600 }}>
              From Joel Cannan{" "}
            </Text>
            <small style={{ color: "gray" }}>Today, 14:30</small>{" "}
            <Badge color="green" ml={50}>
              +2.45%
            </Badge>
          </div>
        </Paper>

        <Paper radius={10} withBorder p={10} ml={30} w={280} h={282} mt={30}>
          <Box
          // style={{ border: "1px solid black" }}
          >
            <Box style={{ marginLeft: "15%", paddingBottom: "15%" }}>
              <IconFingerprint
                style={{ width: "150px", height: "50px", color: "teal" }}
              />
            </Box>
            <Text
              style={{ fontWeight: 900, fontSize: "25px", marginLeft: "15%" }}
            >
              Keep You Safe!
            </Text>
            <Text
              style={{
                color: "gray",
                fontSize: "15px",
                // mt: "5%",
                // mb: "10%",
                // padding: "5%",
              }}
            >
              Update Your Security Password
            </Text>
            <Button
              style={{
                marginTop: "10%",
                marginLeft: "15%",
                color: "white",
                backgroundColor: "teal",
              }}
            >
              Update Your Security
            </Button>
          </Box>
        </Paper>
      </SimpleGrid>
    </>
  );
}
