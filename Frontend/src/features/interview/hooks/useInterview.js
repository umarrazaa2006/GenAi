import { generateInterviewReport, getInterviewReportById, getAllInterviewReports  } from "../services/interview.api";
import { useContext, useEffect } from "react";
import { InterviewContext } from "../Interview.context";
import { useParams } from "react-router";

export const useInterview = () => {
    const context = useContext(InterviewContext);
    const { interviewId } = useParams()
    

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider");
    }

    const { loading, setLoading, interviewReport, setInterviewReport, interviewReports, setInterviewReports } = context;

    const generateReport = async ({ selfDescription, jobDescription, resumeFile }) => {
        setLoading(true);
        try {
            console.log("generateReport");
            const report = await generateInterviewReport({ selfDescription, jobDescription, resumeFile });
            setInterviewReport(report.interviewReport);
            return report;
            
        } catch (error) {
            console.error("Error generating interview report:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    }

    const getReportById = async (interviewId) => {
        setLoading(true);
        try {
            console.log("generate by id");
            const report = await getInterviewReportById(interviewId);
            setInterviewReport(report.interviewReport);
            return report;
        } catch (error) {
            console.error("Error fetching interview report:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    }

    const getAllReports = async () => {
    console.log("getAllReports called"); // add this
    setLoading(true);
    try {
        const reports = await getAllInterviewReports();
        console.log("reports response:", reports); // add this too
        setInterviewReports(reports.interviews || []);
        return reports;
    } catch (error) {
        console.error("Error fetching interview reports:", error);
        throw error;
    } finally {
        setLoading(false);
    }
}

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId);
        }else {
            getAllReports();
        }

    }, [interviewId]);

    return {
        loading,
        setLoading,
        interviewReport,
        setInterviewReport,
        interviewReports,
        setInterviewReports,
        generateReport,
        getReportById,
        getAllReports
    };
};