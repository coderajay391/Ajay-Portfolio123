import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, FileText, CheckCircle2, GraduationCap, Briefcase, Award } from 'lucide-react';
import { personalInfo, experienceData, skillCategories } from '../data/portfolioData';
import { jsPDF } from 'jspdf';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [downloading, setDownloading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleGeneratePDF = () => {
    setDownloading(true);
    try {
      const doc = new jsPDF();
      
      // Header Background
      doc.setFillColor(15, 23, 42); // Slate 900
      doc.rect(0, 0, 210, 45, 'F');

      // Title & Name
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(22);
      doc.text(personalInfo.name, 20, 20);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(12);
      doc.setTextColor(6, 182, 212); // Cyan
      doc.text(personalInfo.occupation, 20, 28);

      doc.setFontSize(9);
      doc.setTextColor(148, 163, 184);
      doc.text(`Email: ${personalInfo.email} | Phone: ${personalInfo.phone} | Location: ${personalInfo.location}`, 20, 36);

      let yPos = 55;

      // Summary
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(15, 23, 42);
      doc.text('PROFESSIONAL SUMMARY', 20, yPos);
      doc.setLineWidth(0.5);
      doc.setLineCap('round');
      doc.line(20, yPos + 2, 190, yPos + 2);

      yPos += 8;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(51, 65, 85);
      const splitBio = doc.splitTextToSize(personalInfo.bio, 170);
      doc.text(splitBio, 20, yPos);
      yPos += (splitBio.length * 5) + 10;

      // Experience
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(15, 23, 42);
      doc.text('WORK EXPERIENCE', 20, yPos);
      doc.line(20, yPos + 2, 190, yPos + 2);

      yPos += 8;
      experienceData.forEach((exp) => {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(15, 23, 42);
        doc.text(`${exp.role} — ${exp.company}`, 20, yPos);

        doc.setFont('helvetica', 'italic');
        doc.setFontSize(9);
        doc.setTextColor(100, 116, 139);
        doc.text(`${exp.period} | ${exp.location}`, 20, yPos + 5);

        yPos += 10;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(51, 65, 85);
        exp.description.forEach((desc) => {
          const bulletText = `• ${desc}`;
          const splitDesc = doc.splitTextToSize(bulletText, 165);
          doc.text(splitDesc, 25, yPos);
          yPos += (splitDesc.length * 4.5) + 3;
        });
        yPos += 5;
      });

      // Skills
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(15, 23, 42);
      doc.text('TECHNICAL SKILLS', 20, yPos);
      doc.line(20, yPos + 2, 190, yPos + 2);

      yPos += 8;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      skillCategories.forEach((cat) => {
        const skillList = cat.skills.map((s) => s.name).join(', ');
        doc.setFont('helvetica', 'bold');
        doc.text(`${cat.title}: `, 20, yPos);
        doc.setFont('helvetica', 'normal');
        doc.text(skillList, 55, yPos);
        yPos += 6;
      });

      yPos += 6;
      // Education & Certification
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(15, 23, 42);
      doc.text('EDUCATION & CERTIFICATION', 20, yPos);
      doc.line(20, yPos + 2, 190, yPos + 2);

      yPos += 8;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text(personalInfo.education.degree, 20, yPos);
      doc.setFont('helvetica', 'normal');
      doc.text(`${personalInfo.education.institution} (${personalInfo.education.duration})`, 20, yPos + 5);

      yPos += 12;
      doc.setFont('helvetica', 'bold');
      doc.text(`Certification: ${personalInfo.certification.title}`, 20, yPos);
      doc.setFont('helvetica', 'normal');
      doc.text(`Issued by ${personalInfo.certification.issuer}`, 20, yPos + 5);

      // Save PDF
      doc.save('Ajay_Kumar_FullStack_Resume.pdf');
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setDownloading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-[#0b0f19] border border-cyan-500/30 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative text-white"
        >
          {/* Modal Header */}
          <div className="sticky top-0 z-10 bg-[#0b0f19]/95 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold tracking-tight">Professional Resume</h3>
                <p className="text-xs text-cyan-400 font-mono">Ajay Kumar • Full Stack Developer</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleGeneratePDF}
                disabled={downloading}
                className="px-5 py-2.5 bg-cyan-500 text-black font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-cyan-500/20 hover:scale-105 transition-transform flex items-center gap-2 disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                {downloading ? 'Generating PDF...' : 'Download PDF'}
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {success && (
            <div className="bg-green-950/80 border border-green-800/80 p-4 mx-6 mt-4 rounded-xl flex items-center gap-3 text-green-300 text-xs font-mono">
              <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
              <span>PDF Resume generated and downloaded successfully!</span>
            </div>
          )}

          {/* Resume Preview Body */}
          <div className="p-8 sm:p-12 space-y-8 bg-[#070913] m-6 rounded-2xl border border-white/5">
            {/* Header Info */}
            <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-white tracking-tight">{personalInfo.name}</h1>
                <p className="text-cyan-400 font-mono text-sm mt-1">{personalInfo.occupation}</p>
              </div>
              <div className="text-xs font-mono text-gray-400 space-y-1 text-left sm:text-right">
                <div>{personalInfo.email}</div>
                <div>{personalInfo.phone}</div>
                <div>{personalInfo.location}</div>
              </div>
            </div>

            {/* Summary */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2 font-bold">Professional Summary</h4>
              <p className="text-gray-300 text-sm leading-relaxed">{personalInfo.bio}</p>
            </div>

            {/* Experience */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-4 font-bold">Work Experience</h4>
              {experienceData.map((exp) => (
                <div key={exp.company} className="space-y-3 bg-white/5 border border-white/5 p-6 rounded-xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h5 className="font-bold text-white text-base">{exp.role} — <span className="text-cyan-400">{exp.company}</span></h5>
                    <span className="text-xs font-mono text-gray-400">{exp.period}</span>
                  </div>
                  <ul className="space-y-2 text-gray-300 text-xs font-light">
                    {exp.description.map((desc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-cyan-400 mt-0.5">•</span>
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.technologies.map((t) => (
                      <span key={t} className="px-2 py-0.5 bg-black/40 border border-white/10 text-[10px] font-mono text-cyan-300 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-3 font-bold">Technical Skills</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skillCategories.map((cat) => (
                  <div key={cat.title} className="bg-white/5 border border-white/5 p-4 rounded-xl">
                    <span className="font-bold text-white text-xs block mb-1">{cat.title}</span>
                    <span className="text-gray-400 text-xs font-mono">{cat.skills.map(s => s.name).join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certification */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-white text-sm">{personalInfo.education.degree}</h5>
                  <p className="text-xs text-gray-400">{personalInfo.education.institution} ({personalInfo.education.duration})</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-white text-sm">{personalInfo.certification.title}</h5>
                  <p className="text-xs text-gray-400">Issued by {personalInfo.certification.issuer}</p>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
