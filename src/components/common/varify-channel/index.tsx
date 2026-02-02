import Form from "@/components/reuseable/from";
import { FromInputs } from "@/components/reuseable/from-inputs";
import ImgUpload from "@/components/reuseable/img-uplod";
import { Button } from "@/components/ui";
import { CircleAlert, CloudUpload } from "lucide-react";
import React, { useState } from "react";
import { FieldValues, useForm } from "react-hook-form";
import { ImgBox } from "../admin/reuseable";
import FavIcon from "@/icon/admin/favIcon";
import { zodResolver } from "@hookform/resolvers/zod";
import { varifyChSchema } from "@/schema";
import { useStoreVarifyMutation } from "@/redux/api/admin/businessApi";
import { modifyPayload } from "@/lib";
import { toast } from "sonner";
import { ResponseApiErrors } from "@/helpers/error/ApiResponseError";

const intImg = {
  banner_preview: "",
};

export default function VarifyChannel({ setIsVarify }: any) {
  const [isImg, setIsImg] = useState<any>(intImg);
  const [storeVarify, { isLoading }] = useStoreVarifyMutation();
 

  const varifyfrom = useForm({
    resolver: zodResolver(varifyChSchema),
    defaultValues: {
      business_phone: "",
      business_email: "",
      business_banner: "",
    },
  });

 

  const handleVarifyChannel = async (values: FieldValues) => {
    try {
      const data = modifyPayload(values);
      const res = await storeVarify(data).unwrap();
      if (res.status) {
        toast.success("Verification message sent successfully!", {
          description: "The admin has been notified. Please wait",
          position: "bottom-right",
        });
        setIsVarify(false);
        varifyfrom.reset();
      }
    } catch (err: any) {
      if (err?.data?.errors) {
        ResponseApiErrors(err.data, varifyfrom);
      }
    }
  };

  return (
    <Form
      className="space-y-6 pt-5"
      from={varifyfrom}
      onSubmit={handleVarifyChannel}
    >
      <FromInputs
        label="Business Email"
        type="email"
        name="business_email"
        placeholder="Enter your business email"
        stylelabel="bg-white"
      />
      <FromInputs
        label="Business Phone"
        name="business_phone"
        placeholder="Enter your business phone"
        type="number"
        stylelabel="bg-white"
        className="[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />

      <div>
        {isImg.banner_preview ? (
          <div className="grid grid-cols-1 border-2 border-dashed p-1 rounded-lg">
            <ImgBox
              className="h-[200px] w-full"
              src={isImg.banner_preview}
              alt="img"
            >
              <ImgUpload
                onFileSelect={(file: File) => {
                  varifyfrom.setValue("business_banner", file as any);
                  setIsImg({
                    ...isImg,
                    banner_preview: URL.createObjectURL(file),
                  });
                }}
              >
                <div className="size-8 right-2 top-2  absolute  cursor-pointer grid place-items-center rounded-md  backdrop-blur-3xl bg-black/50">
                  <FavIcon className="size-4" name="editprofile" />
                </div>
              </ImgUpload>
            </ImgBox>
          </div>
        ) : (
          <div>
            <div className="border-2 border-dashed relative border-gray-300 h-[200px] rounded-lg text-center space-y-3 flex flex-col items-center justify-center">
              <ImgUpload
                onFileSelect={(file: File) => {
                  varifyfrom.setValue("business_banner", file as any);
                  setIsImg({
                    ...isImg,
                    banner_preview: URL.createObjectURL(file),
                  });
                }}
              >
                <div className="flex flex-col items-center justify-center space-y-2.5 py-5">
                  <CloudUpload className="h-12 w-12 text-blacks" />
                  <p className="text-xl font-semibold text-blacks">
                    Upload your Image
                  </p>
                  <p className="text-gray-500">
                    Drag & drop your file or browser
                  </p>
                  <Button variant="primary" type="button">
                    Browse Files
                  </Button>
                </div>
              </ImgUpload>
            </div>
            {varifyfrom?.formState?.errors?.business_banner && (
              <p className="text-reds flex justify-end items-center gap-1 text-sm">
                {
                  varifyfrom?.formState?.errors?.business_banner
                    ?.message as string
                }
                <CircleAlert size={14} />
              </p>
            )}
          </div>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        variant="primary"
        className="rounded-full text-base font-normal w-full"
        disabled={isLoading}
      >
        Submit
      </Button>
    </Form>
  );
}
