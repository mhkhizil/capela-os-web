export type TermainalProps = {
  uuid: string;
};
export type TerminalLoginProps = {
  terminalProps: TermainalProps;
  ssid: string;
  password: string;
};
export type TerminalApprovalProps = {
  device_uuid: string;
  organisation_ssid: string;
  branch_name: string;
  terminal_name: string;
  terminal_role: string;
  requested_lat: string;
  requested_lon: string;
};

export type TerminalDetails = {
  data: {
    terminal: {
      id: number;
      branch_id: number;
      terminal_number: string;
      terminal_name: string;
      terminal_computer_name: string;
      terminal_uuid: string;
      os_version: string;
      status: string;
      login_attempt: number;
      ban_period: string;
    };
    role: any;
    branch: any;
  };
};

export class Terminal {
  terminalProps: TermainalProps | null;
  isAuthorized: boolean = false;
  terminalApprovalProps: TerminalApprovalProps | null = null;
  status: string | null = "";
  constructor(
    terminalProps: TermainalProps,
    isAuthorized: boolean,
    terminalApprovalProps?: TerminalApprovalProps
  ) {
    this.terminalProps = terminalProps;
    this.isAuthorized = isAuthorized;
    this.terminalApprovalProps = terminalApprovalProps || null;
  }
}
