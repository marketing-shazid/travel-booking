"use client";
import {
  CustomTable,
  Deletebtn,
  ImgBox,
  Previewbtn,
  Varifybtn,
} from "@/components/common/admin/reuseable";
import NavTitle from "@/components/common/admin/reuseable/nav-title";
import RadioToggle from "@/components/common/admin/reuseable/radio-toggle";
import SearchBox from "@/components/common/admin/reuseable/search";
import { TableNoItem } from "@/components/common/admin/reuseable/table-no-item";
import { TableSkeleton } from "@/components/common/admin/reuseable/table-skeleton";
import Avatars from "@/components/reuseable/avater";
import Modal from "@/components/reuseable/modal";
import { Pagination } from "@/components/reuseable/pagination";
import { Button, Label, TableCell, TableRow, Textarea } from "@/components/ui";
import useConfirmation from "@/context/delete-modal";
import { useFormFields } from "@/hooks/useFromFields";
import { modifyPayload } from "@/lib";
import {
  useChannelVarifyAcceptMutation,
  useChannelVarifyDeleteMutation,
  useGetVarifyChannelQuery,
} from "@/redux/api/admin/businessApi";
import { CircleAlert } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { useDebounce } from "use-debounce";

export default function ChannelVerification() {
  const { confirm } = useConfirmation();
  const [isPage, setIsPage] = useState<number>(1);
  const [isSearch, setIsSearch] = useState("");
  const [isdetails, setIsDetails] = useState<any>({});
  const [isPreview, setIsPreview] = useState(false);
  const [isAccept, setIsAccept] = useState(false);
  const [value] = useDebounce(isSearch, 1000);
  const query: Record<string, any> = {
    page: isPage,
    ...(value && { search: value }),
  };
  const { data: channelVarifyItem, isLoading } = useGetVarifyChannelQuery({
    ...query,
  });
  const [channelVarifyDelete] = useChannelVarifyDeleteMutation();
  const [channelVarifyAccept, { isLoading: acceptLoading }] =
    useChannelVarifyAcceptMutation();
  const { formData, change, errors, validate, reset } = useFormFields({
    type: "",
    admin_note: "",
  });

  const headers = [
    "Sl. No",
    "Channel name",
    "Busines Email",
    "Busines Phone",
    "Action",
  ];

  const handleDeleteChannel = async (id: string) => {
    const con = await confirm({
      title: "You are going to delete this channel Varify Request",
      description:
        "Once deleted, this channel verification will no longer be accessible to users.",
    });
    if (con) {
      const res = await channelVarifyDelete(id).unwrap();
      if (res.status) {
        setIsDetails({});
        setIsPreview(false);
      }
    }
  };

  const handleSubmitStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = validate({
      type: "Status is required",
      admin_note: "Message is required",
    });
    if (!isValid) return;
    try {
      const data = modifyPayload({
        ...formData,
        _method: "PUT",
      });
      const res = await channelVarifyAccept({
        id: isdetails?.id,
        data,
      }).unwrap();
      if (res.status) {
        toast.success("Action sent successfully", {
          description: "All relevant details have been successfully sent",
          position: "bottom-right",
        });
        resetAccept();
      }
    } catch (err: any) {}
  };

  const resetAccept = () => {
    reset();
    setIsAccept(false);
  };

  useEffect(() => {
    if (isAccept == false) {
      resetAccept();
    }
  }, [isAccept, resetAccept]);

  return (
    <div>
      <NavTitle
        title="Channel Verification"
        subTitle="You can see & manage all the channels of MyTSV from here."
      />
      <SearchBox
        placeholder="Search Channels"
        onSearch={(text) => setIsSearch(text)}
      />

      <div>
        <CustomTable headers={headers}>
          {isLoading ? (
            <TableSkeleton
              colSpan={headers?.length}
              tdStyle="!pl-0 !bg-background"
            />
          ) : channelVarifyItem?.data?.length > 0 ? (
            channelVarifyItem?.data?.map((item: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{index + 1}</TableCell>

                <TableCell className="relative">
                  <div className="flex items-center gap-3">
                    <Avatars
                      src={item?.user?.avatar}
                      fallback={item.user?.channel_name}
                      alt={item?.user?.channel_name}
                      fallbackStyle="avatar"
                    />
                    <span>{item?.user?.channel_name}</span>
                  </div>
                </TableCell>

                <TableCell>{item.business_email}</TableCell>
                <TableCell>{item.business_phone}</TableCell>
                <TableCell>
                  <ul className="flex gap-2">
                    <li>
                      <Previewbtn
                        onClick={() => {
                          setIsDetails(item);
                          setIsPreview(true);
                        }}
                      />
                    </li>
                    <li>
                      <Varifybtn
                        onClick={() => {
                          setIsDetails(item);
                          setIsAccept(true);
                        }}
                      />
                    </li>
                    <li>
                      <Deletebtn onClick={() => handleDeleteChannel(item.id)} />
                    </li>
                  </ul>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableNoItem
              colSpan={headers?.length}
              title="No channels Verification are available at the moment"
              tdStyle="!bg-background"
            />
          )}
        </CustomTable>
      </div>
      <ul className="flex flex-wrap justify-end my-7">
        <li className="font-medium">
          <Pagination
            onPageChange={(v: any) => setIsPage(v)}
            {...channelVarifyItem?.meta}
            activeStyle="!rounded-full !bg-reds !border-none !text-white hover:!text-white"
            itemStyle="rounded-full"
          ></Pagination>
        </li>
      </ul>
      {/* == info preview== */}
      <Modal
        title="Verification Information"
        open={isPreview}
        setIsOpen={setIsPreview}
        className="sm:max-w-xl"
        titleStyle="text-center"
      >
        <div className="space-y-3">
          <div className="border flex items-center justify-between rounded-md p-2">
            <div className="flex items-center gap-3">
              <Avatars
                src={isdetails?.user?.avatar || "/blur.png"}
                fallback={isdetails.user?.channel_name}
                alt={isdetails?.user?.channel_name}
                fallbackStyle="avatar"
              />
              <span>{isdetails?.user?.channel_name}</span>
            </div>
            <Deletebtn onClick={() => handleDeleteChannel(isdetails.id)} />
          </div>
          <ul>
            <li>
              <span className="font-medium"> Busines Email: </span>{" "}
              <span>{isdetails?.business_email}</span>
            </li>
            <li>
              <span className="font-medium"> Busines Phone:</span>{" "}
              <span>{isdetails?.business_phone}</span>
            </li>
          </ul>
          <ImgBox
            className="h-[200px] w-full"
            src={isdetails?.business_banner}
            alt="img"
          ></ImgBox>
        </div>
      </Modal>
      {/* ====  accept/reject ==== */}
      <Modal
        title="Cause of Action"
        open={isAccept}
        setIsOpen={setIsAccept}
        titleStyle="text-center"
      >
        <form onSubmit={handleSubmitStatus} className="space-y-4">
          <div>
            <h2 className="font-medium text-blacks mb-1">Select Option</h2>
            <RadioToggle
              value={formData.type}
              onValueChange={(v) => change("type", v)}
              options={[
                { label: "Accept", value: "accept" },
                { label: "Reject", value: "reject" },
              ]}
              className="flex-col items-start"
            />
            {errors.type && (
              <p className="text-red-500 flex justify-end items-center text-right">
                <span className="mr-1"> {errors.type}</span>{" "}
                <CircleAlert size={14} />
              </p>
            )}
          </div>
          <div className="relative mt-7">
            <Textarea
              value={formData.admin_note}
              onChange={(e) => change("admin_note", e.target.value)}
              className="resize-none rounded-xl border scrollbar-hide min-h-30"
              placeholder="Write the message"
            />
            <Label className="text-blacks text-base font-medium absolute -top-3 left-7 bg-white px-3">
              Message
            </Label>
            {errors.admin_note && (
              <p className="text-red-500 flex justify-end items-center text-right">
                <span className="mr-1"> {errors.admin_note}</span>{" "}
                <CircleAlert size={14} />
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-10">
            <Button
              type="button"
              className="bg-[#F0F0F0] hover:bg-[#F0F0F0] text-black w-full rounded-full"
              onClick={() => resetAccept()}
            >
              Close
            </Button>
            <Button
              disabled={acceptLoading}
              variant="primary"
              className="w-full rounded-full"
            >
              Submit
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
