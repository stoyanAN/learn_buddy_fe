import {Sidebar} from "@/shared/components/layouts/Sidebar.tsx";
import {Outlet} from "react-router";

export default function DashboardLayout() {

    return <div className="flex">
        <div className="">
            <Sidebar/>
        </div>
        <div className="w-full">
            <Outlet/>
        </div>
    </div>
}
