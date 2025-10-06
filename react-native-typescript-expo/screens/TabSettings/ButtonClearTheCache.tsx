import { Directory, Paths } from "expo-file-system";
import ZButtonSettings from "../../components/buttons/ZButtonSettings";
import { PixelScalable } from "../../hooks/Template";
import { useEffect, useState } from "react";
import { formatBytes } from "../../hooks/files";

export default function ButtonClearTheCash() {

  const DeleteTheCache = async () => {
    const cashDirectory = new Directory(Paths.cache);
    const info = await cashDirectory.info();
    console.log("info:", info);

    await cashDirectory.delete();

    LoadTheDetails()
  }

  const [cashBytes, set_cashBytes] = useState<number>(0);

  const LoadTheDetails = async () => {

    const cashDirectory = new Directory(Paths.cache);
    const info = await cashDirectory.info();

    const sizeFor = info.size as number;


    console.log("sizeFor:", sizeFor);
    set_cashBytes(!isNaN(sizeFor) && sizeFor !== undefined && sizeFor !== null ? sizeFor : 0);


  }

  useEffect(() => {
    LoadTheDetails()
  }, []);

  return <ZButtonSettings
    onPress={() => {
      DeleteTheCache()
    }}
    icon="clean" hideArrow={true} label={`Clear Cash (${formatBytes(cashBytes)})`} style={{
      marginBottom: PixelScalable(27)
    }} />;
}