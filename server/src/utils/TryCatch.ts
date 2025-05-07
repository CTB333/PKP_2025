import Log from "./Log";

const TryCatch = async (
  tryFunc: (() => void) | (() => Promise<void>),
  catchFunc: ((err?: string) => void) | ((err?: string) => Promise<void>),
  params?: {
    errLoc?: string;
    debug?: boolean;
  }
) => {
  try {
    await tryFunc();
  } catch (e: any) {
    Log.red(`${params?.errLoc ? params?.errLoc + " " : ""}Error`, false);
    Log.yellow(e.message, false);
    // Log.yellow(e);
    await catchFunc(e.message);
  }
};

export default TryCatch;
