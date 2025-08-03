import { useEffect, useState } from "react";
import { getPackages } from "../api/packageApi";
import PackageCard from "../components/PackageCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const PackageList = ()=>{
    const [packages,setPackages] = useState([])
    
    useEffect(() => {
        const fetchPackages = async () => {
            try {
            const data = await getPackages();
            setPackages(data);
            } catch (error) {
            console.error("Error fetching packages", error);
            }
        };

        fetchPackages();
        }, []);
    return (
        <>
        <Navbar />
        <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">Available Packages</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {packages.map(pkg => (
            <PackageCard key={pkg.id} pkg={pkg} showButton={true}/>
            ))}
        </div>
        </div>
        <Footer />
        </>
        
    );
}
export default PackageList;