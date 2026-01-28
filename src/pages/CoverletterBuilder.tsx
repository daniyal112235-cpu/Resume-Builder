import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, Download, ArrowLeft, Sparkles, FileText, Send } from 'lucide-react';
import { useResumeStore } from '../../store/useResumeStore';

export const CoverLetterBuilder: React.FC = () => {
  const { resumeData } = useResumeStore();
  const navigate = useNavigate();
  
  const [coverLetter, setCoverLetter] = useState({
    recipientName: 'Hiring Manager',
    recipientTitle: '',
    company: '',
    position: '',
    introduction: `I am writing to express my keen interest in the ${resumeData.personalInfo.jobTitle} position at your company. With my extensive experience in the field and proven track record of success, I am confident that I would be a valuable addition to your team.`,
    body: `In my previous role at ${resumeData.experiences[0]?.company || 'TechCorp Solutions'}, I successfully ${resumeData.experiences[0]?.description?.toLowerCase() || 'led a team of developers to modernize legacy systems'}. This experience has equipped me with the skills and knowledge necessary to excel in this position and contribute to your organization's success.\n\nI am particularly drawn to this opportunity because of your company's reputation for innovation and excellence. I am eager to bring my expertise in ${resumeData.skills.map(s => s.name).join(', ')} to your team and help drive your projects forward.`,
    closing: 'Thank you for considering my application. I have attached my resume for your review and would welcome the opportunity to discuss how my skills and experience align with your needs in an interview. I look forward to hearing from you.',
    signature: `Sincerely,\n\n${resumeData.personalInfo.firstName} ${resumeData.personalInfo.lastName}\n${resumeData.personalInfo.phone}\n${resumeData.personalInfo.email}`,
  });

  const handleInputChange = (field: string, value: string) => {
    setCoverLetter(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const generateWithAI = () => {
    // This would call an AI API in a real app
    setCoverLetter(prev => ({
      ...prev,
      introduction: `I am excited to apply for the ${prev.position || resumeData.personalInfo.jobTitle} position at ${prev.company || 'your company'}. With ${resumeData.experiences.length}+ years of experience in ${resumeData.personalInfo.jobTitle.toLowerCase()}, I have developed the skills and expertise necessary to make an immediate impact.`,
      body: `My background includes significant achievements such as ${resumeData.experiences[0]?.description?.toLowerCase() || 'leading successful development projects'}. I have hands-on experience with ${resumeData.skills.slice(0, 3).map(s => s.name).join(', ')} and a proven ability to ${resumeData.summary.split('.')[0]?.toLowerCase() || 'deliver high-quality solutions'}.\n\nWhat excites me most about this opportunity is the chance to contribute to ${prev.company || 'your company'}'s mission. I am confident that my combination of technical skills and industry knowledge makes me an ideal candidate for this role.`,
      closing: 'I have attached my resume which provides further detail about my qualifications. I would appreciate the opportunity to discuss how my experience and skills can benefit your team. Thank you for your time and consideration.',
    }));
  };

  const exportCoverLetter = () => {
    const content = `
${resumeData.personalInfo.firstName} ${resumeData.personalInfo.lastName}
${resumeData.personalInfo.phone} | ${resumeData.personalInfo.email} | ${resumeData.personalInfo.city}, ${resumeData.personalInfo.country}

${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}

${coverLetter.recipientName}
${coverLetter.recipientTitle ? coverLetter.recipientTitle + '\n' : ''}${coverLetter.company}

Dear ${coverLetter.recipientName},

${coverLetter.introduction}

${coverLetter.body}

${coverLetter.closing}

${coverLetter.signature}
    `.trim();

    const element = document.createElement('a');
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${resumeData.personalInfo.firstName}_${resumeData.personalInfo.lastName}_Cover_Letter.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const printCoverLetter = () => {
    const printContent = document.getElementById('cover-letter-preview');
    if (printContent) {
      const originalContents = document.body.innerHTML;
      const printContents = printContent.innerHTML;
      
      document.body.innerHTML = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Cover Letter - ${resumeData.personalInfo.firstName} ${resumeData.personalInfo.lastName}</title>
          <style>
            body { 
              font-family: 'Inter', sans-serif; 
              margin: 20mm; 
              line-height: 1.6;
              color: #1f2937;
            }
            .header { margin-bottom: 40px; }
            .date { margin-bottom: 40px; }
            .salutation { margin-bottom: 20px; }
            .paragraph { margin-bottom: 20px; }
            .signature { margin-top: 60px; }
            @media print {
              body { margin: 20mm; }
            }
          </style>
        </head>
        <body>${printContents}</body>
        </html>
      `;
      
      window.print();
      document.body.innerHTML = originalContents;
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-slate-200 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft size={20} /> Back
            </button>
            <div className="flex items-center gap-2">
              <FileText className="text-blue-600" size={24} />
              <h1 className="text-xl font-bold text-slate-900">Cover Letter Builder</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={generateWithAI}
              className="flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-medium hover:bg-slate-200 transition-colors"
            >
              <Sparkles size={16} /> AI Enhance
            </button>
            <button
              onClick={printCoverLetter}
              className="flex items-center gap-2 bg-white text-slate-700 px-4 py-2 rounded-lg font-medium hover:bg-slate-50 transition-all border border-slate-200"
            >
              <Send size={16} /> Print
            </button>
            <button
              onClick={exportCoverLetter}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
            >
              <Download size={18} /> Export
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 grid lg:grid-cols-2 gap-8">
        {/* Editor */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Recipient Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Recipient Name</label>
                <input
                  type="text"
                  value={coverLetter.recipientName}
                  onChange={(e) => handleInputChange('recipientName', e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Hiring Manager"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Recipient Title (Optional)</label>
                <input
                  type="text"
                  value={coverLetter.recipientTitle}
                  onChange={(e) => handleInputChange('recipientTitle', e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Senior Hiring Manager"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
                <input
                  type="text"
                  value={coverLetter.company}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Company Inc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Position Applied For</label>
                <input
                  type="text"
                  value={coverLetter.position}
                  onChange={(e) => handleInputChange('position', e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder={resumeData.personalInfo.jobTitle}
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Cover Letter Content</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Introduction</label>
                <textarea
                  rows={4}
                  value={coverLetter.introduction}
                  onChange={(e) => handleInputChange('introduction', e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Body Paragraphs</label>
                <textarea
                  rows={6}
                  value={coverLetter.body}
                  onChange={(e) => handleInputChange('body', e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Closing</label>
                <textarea
                  rows={3}
                  value={coverLetter.closing}
                  onChange={(e) => handleInputChange('closing', e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
          <div id="cover-letter-preview" className="space-y-6">
            <div className="header">
              <div className="text-lg font-bold text-slate-900">
                {resumeData.personalInfo.firstName} {resumeData.personalInfo.lastName}
              </div>
              <div className="text-sm text-slate-600">
                {resumeData.personalInfo.phone} | {resumeData.personalInfo.email} | {resumeData.personalInfo.city}, {resumeData.personalInfo.country}
              </div>
            </div>

            <div className="date text-slate-600">
              {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </div>

            <div className="recipient">
              <div className="font-medium text-slate-900">{coverLetter.recipientName}</div>
              {coverLetter.recipientTitle && <div className="text-slate-600">{coverLetter.recipientTitle}</div>}
              <div className="text-slate-600">{coverLetter.company}</div>
            </div>

            <div className="salutation font-medium">Dear {coverLetter.recipientName},</div>

            <div className="content space-y-4">
              <div className="paragraph">{coverLetter.introduction}</div>
              <div className="paragraph whitespace-pre-line">{coverLetter.body}</div>
              <div className="paragraph">{coverLetter.closing}</div>
            </div>

            <div className="signature whitespace-pre-line text-slate-900">
              {coverLetter.signature}
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
            <div className="flex items-start gap-3">
              <Sparkles className="text-blue-600 mt-0.5" size={16} />
              <div>
                <div className="text-sm font-medium text-slate-900">Pro Tip</div>
                <div className="text-xs text-slate-600">
                  Customize your cover letter for each application. Mention specific skills from your resume that match the job requirements.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};