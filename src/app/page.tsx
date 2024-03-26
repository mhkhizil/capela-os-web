
import { TerminalService } from "./core/services/terminal.service";



export default async function Home() {
  

  const terminalService = new TerminalService();
  try{
    const terminal = await terminalService.Login("123123","mypc");
    console.log("---->data form main page:" + JSON.stringify(terminal)+"\n");
  }
  catch(error){
    console.log("error occur")
  }
  
  

  // if (terminal.isAuthorized) redirect("/Authentication/Authenticated");
  // else redirect("/Authentication/Unauthenticated");
}
