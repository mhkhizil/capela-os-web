"use client";

import CapellaButton from "@/app/component/theme/Capella-Button";
import Link from "next/link";
import { useGetAllAssets } from "@/app/hooks/assetHooks";
import { Suspense } from 'react';

import { sampleRateUpdateTableData } from "@/app/constant/sample";
import ExchangeRateUpdateTable from "./exchangeRateUpdateTable";
import { useGetAllExchangeRateUpdateList } from "@/app/hooks/exchangePairHooks";
import Loading from '@/webpages/shared/components/Loading';

async function ExchangeRateUpdate() {
  const exchangeSecurityList = useGetAllExchangeRateUpdateList();

  if (!exchangeSecurityList?.data) {
    return (<></>)
  }

  return (
    <div className="flex w-full  flex-col pt-[40px] pl-[50px] pb-[24px] pr-[50px] h-[calc(100vh-98px)] overflow-y-auto custom-scrollbar">
      <div className="flex w-full items-start flex-row">
        <div className="flex w-full font-[400] text-[14px] text-[#FFFFFF] mb-[64px] items-center">
          EXCHANGE/RATE/UPDATE
        </div>
      </div>

      <div className="flex w-full flex-col ">
        <ExchangeRateUpdateTable
          isLoading={exchangeSecurityList.isLoading}
          // tableData={exchangeSecurityList.data}
          tableData={exchangeSecurityList.data}
        />
      </div>
    </div>
  );
}

export default function ExchangeRateUpdateServer() {
  return (
    <Suspense fallback={<Loading />}>
      <ExchangeRateUpdate />
    </Suspense>
  );
}