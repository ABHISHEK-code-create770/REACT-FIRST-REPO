"use server";
export async function Savename(formData){
    const name=formData.get("name");
    return {message:{name}};
}
