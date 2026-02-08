const { StatusCodes } = require('http-status-codes')
const { BadRequestError } = require('../errors')
const JobSchema = require('../models/Job')
const Job = require('../models/Job')

const getAllJobs = async (req, res) => {
    const jobs = await Job.find({ createdBy: req.user.userId})
    res.status(StatusCodes.OK).json({ jobs, count: jobs.length})
}
const getJob = async (req, res) => {
    const jobId = req.params.id
    const userId = req.user.userId

    console.log(jobId)
    const job = await Job.findOne({ _id: jobId, createdBy: userId})
    if (!job) {
        throw new BadRequestError(`No job with id: ${id}`)
    }
    res.status(StatusCodes.OK).json({ job })
}
const createJob = async (req, res) => {
    const { company, position } = req.body
    
    if (!company || !position) {
        throw new BadRequestError('Provide company name and job position')
    }

    req.body.createdBy = req.user.userId
    const job = await JobSchema.create(req.body)
    res.status(StatusCodes.OK).json({job})    
}
const updateJob = async (req, res) => {
    const jobId = req.params.id
    const userId = req.user.userId
    const newJob = req.body

    if (!jobId || !userId) {
        throw new BadRequestError(`Provide a valid user or job id`)
    }

    const job = await Job.findOneAndUpdate({ _id: jobId, createdBy: userId}, newJob)

    if (!job) {
        throw new BadRequestError(`No job job with id: ${jobId}`)
    }
    res.send('update job')
}
const deleteJob = async (req, res) => {
    const jobId = req.params.id
    const userId = req.user.userId
    const job = await Job.findOneAndDelete({ _id: jobId, createdBy: userId})    

    if (!job) {
        throw new BadRequestError(`No job with id: ${jobId}`)
    }
    res.status(StatusCodes.OK).json({ job })
}

module.exports = {
    getAllJobs,
    getJob,
    createJob,
    updateJob, 
    deleteJob
}