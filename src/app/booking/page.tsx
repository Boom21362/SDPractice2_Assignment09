import DateReserve from '@/components/DateReserve'
import { getServerSession } from "next-auth";
import { authOptions } from '../api/auth/[...nextauth]/authOptions';
import getUserProfile from "@/libs/getUserProfile";

export default async function Booking(){
    
    const session = await getServerSession(authOptions)
    if(!session|| !session.user.token) return null

    const profile = await getUserProfile(session.user.token)
    var createdAt = new Date(profile.data.createdAt)

    return(
        <main className="w-[100%] flex flex-col items-center space-y-10 overflow-hidden">

    <div>
        <main className="bg-slate-100">
            <div className="text-2xl font-bold text-center">{profile.data.name}</div>
            <table className="table-auto border-separate border-spacing-2
            ">
                <tbody>
                <tr><td>Email</td><td>{profile.data.email}</td></tr>
                <tr><td>Tel.</td><td>{profile.data.tel}</td></tr>
                <tr><td>Member Since</td><td>{createdAt.toString()}</td></tr>
                </tbody>
            </table>
        </main>
            </div>
            <div className="text-3xl size-3xl font-bold m-10"> Venue Booking</div>
            
            <div className="w-fit space-y-2">
                <DateReserve/>
           </div>
           <button name='Book Venue' className="block w-fit rounded-md space-y-2 bg-neutral-800 px-6 py-3 text-xl font-semibold text-white shadow-md transition-all duration-300 ease-in-out hover:bg-neutral-700 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]">
            Book Venue</button>
        </main>
    );
}