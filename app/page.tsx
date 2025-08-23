import { Route } from "@/utils/utils";
import { redirect } from "next/navigation";

export default function Home() {
  redirect(Route.Dashboard);
}
