import {Sidebar} from "@/shared/components/layouts/Sidebar.tsx";

export default function DashboardLayout() {

    return <div className="grid grid-cols-4">
        <div className="col-span-1">
            <Sidebar/>
        </div>
    </div>
}
