const db = require('../db/database');

exports.generateTaskInsights = () => {
  const today = new Date().toISOString().split('T')[0];
  const nextThreeDays = new Date();
  nextThreeDays.setDate(nextThreeDays.getDate() + 3);
  const futureDate = nextThreeDays.toISOString().split('T')[0];
  
  // Get open tasks count
  const openTasksQuery = db.prepare(
    "SELECT COUNT(*) as total FROM tasks WHERE status != 'Done'"
  );
  const openTasksCount = openTasksQuery.get().total;
  
  // Get tasks due soon
  const dueSoonQuery = db.prepare(
    "SELECT COUNT(*) as total FROM tasks WHERE status != 'Done' AND due_date BETWEEN ? AND ?"
  );
  const dueSoonCount = dueSoonQuery.get(today, futureDate).total;
  
  // Get priority breakdown
  const priorityQuery = db.prepare(
    "SELECT priority, COUNT(*) as count FROM tasks WHERE status != 'Done' GROUP BY priority"
  );
  const priorityData = priorityQuery.all();
  
  // Generate summary text
  let summaryMessage = '';
  
  if (openTasksCount === 0) {
    summaryMessage = 'Great job! All tasks are completed.';
  } else {
    summaryMessage = `You have ${openTasksCount} pending task${openTasksCount !== 1 ? 's' : ''}. `;
    
    if (dueSoonCount > 0) {
      summaryMessage += `⚠️ ${dueSoonCount} ${dueSoonCount !== 1 ? 'require' : 'requires'} attention in the next 3 days. `;
    }
    
    if (priorityData.length > 0) {
      const highestPriority = priorityData.reduce((prev, current) => 
        current.count > prev.count ? current : prev
      );
      
      const percentage = (highestPriority.count / openTasksCount) * 100;
      
      if (percentage >= 70) {
        summaryMessage += `Your focus is mainly on ${highestPriority.priority} priority tasks (${Math.round(percentage)}%).`;
      } else {
        summaryMessage += 'Your tasks are distributed across different priority levels.';
      }
    }
  }
  
  return {
    summary: summaryMessage,
    metrics: {
      openTasks: openTasksCount,
      dueSoon: dueSoonCount,
      priorityDistribution: priorityData
    }
  };
};