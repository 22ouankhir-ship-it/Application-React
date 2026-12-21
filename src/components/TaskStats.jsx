
function TaskStats({ tasks }) {

  const total = tasks.length;

  const attente = tasks.filter(
    (task) => task.statut === "En attente"
  ).length;

  const cours = tasks.filter(
    (task) => task.statut === "En cours"
  ).length;

  const terminees = tasks.filter(
    (task) => task.statut === "Terminée"
  ).length;

  return (
    <div style={{
      padding: "20px",
      margin: "20px",
      border: "1px solid gray",
      borderRadius: "10px"
    }}>
      <h2>Statistiques des tâches</h2>

      <p>Total des tâches : {total}</p>
      <p>En attente : {attente}</p>
      <p>En cours : {cours}</p>
      <p>Terminées : {terminees}</p>
    </div>
  );
}

export default TaskStats;
