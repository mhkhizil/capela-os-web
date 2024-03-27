

import { useMutation, useQuery } from "@tanstack/react-query";
import { TerminalService } from "../core/services/terminal.service";
import { Terminal, TerminalApprovalProps } from "../core/data/dto/terminalDto";

const getTerminal = async () => {
  const terminal = new TerminalService();
  const response = await terminal.getTerminalStatus("123-123-123");
  return response;
};

const terminalApproval=async(props:TerminalApprovalProps)=>{
    const terminal=new TerminalService();
    const response:Terminal=await terminal.TerminalApprove(props)
    return response;
}

export const useTerminal = () => {
  return useQuery({
    queryKey:[],
    queryFn: () => getTerminal(),
  });
};

export const useTerminalApproval=()=>{
    return useMutation({
        mutationKey:['props'],
        mutationFn:(props:TerminalApprovalProps)=>terminalApproval(props)
    })
}
