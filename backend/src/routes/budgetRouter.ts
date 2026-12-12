import { Router } from "express";
import { BudgetController } from "../controllers/BudgetController";
import { hasAccess, validateBudgetExists, validateBudgetId, validateBudgetInput } from "../middleware/budget";
import { ExpensesController } from "../controllers/ExpenseController";
import { belongsToBudget, validateExpenseExists, validateExpenseId, validateExpenseInput } from "../middleware/Expense";
import { authenticate } from "../middleware/auth";

const router = Router()
router.use(authenticate)

router.param('budgetId', validateBudgetId)
router.param('budgetId', validateBudgetExists)
router.param('budgetId', hasAccess)
router.param('expenseId', validateExpenseId)
router.param('expenseId', validateExpenseExists)
router.param('expenseId', belongsToBudget)

router.get('/', BudgetController.getAll)

router.post('/', validateBudgetInput, BudgetController.create)

router.get('/:budgetId', BudgetController.getById)

router.put('/:budgetId', validateBudgetInput, BudgetController.updateById)

router.delete('/:budgetId', BudgetController.deleteById)


/**Routes de Expense */
router.post('/:budgetId/expenses', validateExpenseInput, ExpensesController.create)
router.get('/:budgetId/expenses/:expenseId', ExpensesController.getById)
router.put('/:budgetId/expenses/:expenseId', ExpensesController.updateById)
router.delete('/:budgetId/expenses/:expenseId', ExpensesController.deleteById)

export default router