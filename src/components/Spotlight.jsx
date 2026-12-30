import { Link } from 'react-router-dom'
import { ArrowRight, Activity, BookOpen, TriangleAlert } from 'lucide-react'

function Snapshot(){
  return <div className="snapshot">
    <div className="windowbar"><i/><i/><i/>edutrion / Greenfield School / Term 2</div>
    <div className="readout">
      <div className="metrics">
        {[['Students','1,248','32 classes'],['Attendance','92.4%','↑ 3.8% this week'],['Follow-up','18','Students']].map(([label,n,note])=>
          <div key={label}>{label}<strong>{n}</strong><span>{note}</span></div>)}
      </div>
      <div className="pulse"><Activity size={16}/> Attendance <div/><b>92.4%</b></div>
      <div className="breakdown">
        <div>Students needing support <span>By year</span></div>
        {[6,5,4,2,1].map((n,i)=><div key={i}>Year {9+i}<span><i style={{width:n/6*100+'%'}}/></span><b>{n}</b></div>)}
      </div>
      <div className="notice"><TriangleAlert size={15}/> <b>Year 9</b> Attendance fell for six students this week.</div>
    </div>
  </div>
}
export default function Spotlight(){
 return <section className="spotlight"><div className="container split">
   <div>
    <span className="signal">● Education intelligence</span>
    <h1>See the signs<br/><em>earlier.</em><br/>Give students<br/><strong>support</strong><br/>sooner.</h1>
    <p>EduTrion brings attendance, grades, and learning progress together so teachers can see <b>who needs help</b> and where to start.</p>
    <div className="spot-actions">
      <Link className="button button-primary" to="/get-started">Get started <ArrowRight size={17}/></Link>
      <Link className="button button-outline" to="/attendance"><BookOpen size={16}/> View case study</Link>
    </div>
    <div className="segments">{['Schools','Universities','Exam bodies','Education authorities'].map(x=><span key={x}>{x}</span>)}</div>
   </div>
   <Snapshot/>
 </div></section>
}
