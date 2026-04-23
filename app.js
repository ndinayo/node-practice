import fs from "fs/promises";
async function readFile(){
  try{
    const file1 = await fs.readFile("file1.txt", "utf8");
    const file2 = await fs.readFile("file2.txt", "utf8");

    console.log("Files Read");
    console.log("file1:", file1);
    console.log("file2:", file2);

    await fs.writeFile("output.txt", file1 + "\n" + file2);
    console.log("Output file created");


  }catch (error){
    console.error("It is not loading", error)

  }

}

readFile()