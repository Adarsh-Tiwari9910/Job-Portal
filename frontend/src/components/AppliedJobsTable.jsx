import { useSelector } from "react-redux"
import { Badge } from "./ui/badge"
import { Table, TableCaption, TableHeader, TableRow, TableHead, TableBody, TableCell } from "./ui/table"

const AppliedJobsTable = () => {
    // 🛑 FIX 1: Safely read the property. It's good practice to provide an empty object 
    // to the destructuring just in case 'store.job' is undefined.
    const { allAppliedjobs } = useSelector(store => store.job || {}); 

    // 🛑 FIX 2: Check if the variable is actually an array AND if it's empty.
    const isNoJobs = !Array.isArray(allAppliedjobs) || allAppliedjobs.length === 0;

    // Use a conditional return if there are no jobs or the data hasn't loaded yet.
    if (isNoJobs) {
        return (
            <div className="p-5 text-center text-gray-500">
                You haven&apos;t applied to any job yet.
            </div>
        );
    }
    
    return (
        <div>
            <Table>
                <TableCaption>A list of your applied jobs</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Job Role</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead className='text-right'>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {/* Now we safely map over the array because we know it exists */}
                    {allAppliedjobs.map((appliedJob) => (
                        <TableRow key={appliedJob?._id}>
                            <TableCell>{appliedJob?.createdAt?.split("T")[0]}</TableCell>
                            {/* Use optional chaining for nested properties */}
                            <TableCell>{appliedJob?.job?.title}</TableCell>
                            <TableCell>{appliedJob?.job?.company}</TableCell>
                            <TableCell className="text-right">
                                <Badge 
                                    className={`${appliedJob.status === "rejected" ? 'bg-red-400' : appliedJob.status === 'pending' ? 'bg-gray-400' : 'bg-green-400'}`}
                                >
                                    {appliedJob?.status.toUpperCase()}
                                </Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}

export default AppliedJobsTable;