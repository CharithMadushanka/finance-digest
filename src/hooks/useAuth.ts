import AsyncStorage from "@react-native-async-storage/async-storage";

export default function useAuth(): {
  storePasscode: (passcode: string) => Promise<void>;
  getPasscode: () => Promise<string | null>;
  deletePasscode: () => Promise<void>;
  isPasscodeSet: () => Promise<boolean>;
  isPasscodeCorrect: (passcode: string) => Promise<boolean>;
} {
  const storePasscode = async (passcode: string) => {
    await AsyncStorage.setItem("passcode", passcode);
  };

  const getPasscode = async () => {
    const passcode = await AsyncStorage.getItem("passcode");
    return passcode;
  };

  const deletePasscode = async () => {
    await AsyncStorage.removeItem("passcode");
  };

  const isPasscodeSet = async () => {
    const passcode = await getPasscode();
    return passcode !== null;
  };

  const isPasscodeCorrect = async (passcode: string) => {
    const storedPasscode = await getPasscode();
    return storedPasscode === passcode;
  };

  return {
    storePasscode,
    getPasscode,
    deletePasscode,
    isPasscodeSet,
    isPasscodeCorrect,
  };
}
