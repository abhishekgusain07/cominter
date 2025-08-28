"use client";

import { useAtomValue, useSetAtom } from "jotai";
import { LoaderIcon } from "lucide-react";
import { errorMessageAtom, loadingMessageAtom, screenAtom } from "../../atoms/widget-atoms";
import { WidgetHeader } from "../components/widget-header";
import { useEffect, useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@workspace/backend/_generated/api";


type InitStep =  "org" | "session" | "settings" | "vapi" | "done";

export const WidgetLoadingScreen = ({
    organizationId
}: {
    organizationId: string | null
}) => {
    const [step, setStep] = useState<InitStep>("org")
    const [sessionValid, setSessionValid] = useState<boolean>(false)


    const setErrorMessage = useSetAtom(screenAtom)
    const validateUser = useMutation(api.public.organizations.validate)
    useEffect(() => {
        if(step !== 'org') {
            return; 
        }
        if(!organizationId) {
            setErrorMessage("Organization Id is required");
            setsScreen("error")
        }
    })
    return (
        <>
            <WidgetHeader>
                <div className="flex flex-col justify-between gap-y-2 px-2 py-6 font-semibold ">
                    <p className="text-3xl">
                        Hola amigo! 👋
                    </p>
                    <p className="text-lg">
                        Let&apos; get you started
                    </p>
                </div>
            </WidgetHeader>
            <div className="flex items-center justify-center flex-col flex-1 gap-y-4 p-4 text-muted-foreground">
                <LoaderIcon className="animate-spin" />
                <p className="text-sm">
                    {loadingMessage || "Loading ... "}
                </p>
            </div>
        </>
    )
}