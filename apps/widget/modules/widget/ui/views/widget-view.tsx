"use client"
import { WidgetFooter } from "../components/widget-footer"
import { WidgetHeader } from "../components/widget-header"
import { useAtomValue } from "jotai"
import { WidgetAuthScreen } from "@/modules/widget/ui/screens/widget-auth-screen"
import { screenAtom } from "@/modules/widget/atoms/widget-atoms"

 

interface Props {
    organizationId: string
}
export const WidgetView = ({
    organizationId
}: Props) => {
    const screen = useAtomValue(screenAtom)
    const screenComponent = {
        erorr: <p>Todo: Error</p>,
        loading: <p>Todo: loading</p>,
        auth: <WidgetAuthScreen />,
        voice: <p>Todo: voice</p>,
        inbox: <p>Todo: inbox</p>,
        selection: <p>Todo: selection</p>,
        chat: <p>Todo: chat</p>,
        contact: <p>Todo: contact</p>,
    }
    return (
        <main className="min-h-screen min-w-screen flex h-full w-full flex-col  overflow-hidden rounded-xl border bg-muted">
            {screenComponent[screen]}
            {/* <WidgetFooter /> */}
        </main>
    )
}

