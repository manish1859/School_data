const Fees = require("../model/fees");
const school_data = require("../model/school");


const createFees = async (req, res) => {
    try {
        const { student_id, amount, paymentMode } = req.body;

        
        const student = await school_data.findOne({ student_id });

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }

        const generatedInvoice = `INV-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

        const fee = await Fees.create({
            studentId: student._id,
            student_id: student.student_id,
            fullName: student.fullName,
            contact: student.contact,
            amount: Number(amount),
            totalAmount: student.fees || student.finalAmount || 0,
            description: req.body.description || "School Fee Payment",
            transactionId: req.body.transactionId || `TXN${Date.now()}`,
            paymentMode: paymentMode || "Cash",
            invoiceNumber: req.body.invoiceNumber || generatedInvoice
        });

        return res.status(201).json({
            success: true,
            data: fee,
            message: "Fee payment recorded successfully"
        });

    } catch (error) {
        console.error("createFees error:", error);
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getfees = async (req, res) => {
    try {
        const studentFees = await Fees.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            data: studentFees || []
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


const getStudentById = async (req, res) => {
  try {
    const { id } = req.params; 

    const student = await school_data.findOne({ student_id: id }).select('fullName contact fees finalAmount email course');

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    return res.status(200).json({
      success: true,
      data: student
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const invoiceupdate=async(req,res)=>{
    try {
        const{id}=req.params;
        const updateinvoice=await Fees.findByIdAndUpdate(id,req.body,{new:true});

        return res.status(201).json({
            success:true,
            data:updateinvoice,
            message:"update successfully"
        });
        
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"Not updated"
        });
    }
};

module.exports = { createFees, getfees, getStudentById, invoiceupdate };